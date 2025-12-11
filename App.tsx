import React, { useState, useEffect } from 'react';
import { Sparkles, Wand2, Moon, Sun } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { StyleGrid } from './components/StyleGrid';
import { ResultView } from './components/ResultView';
import { generateStyledImage } from './services/geminiService';
import { StylePreset } from './types';

function App() {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
  
  // Theme state initialization
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Apply theme class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleImageSelect = (base64: string) => {
    setSourceImage(base64);
    setResultImage(null);
    setError(null);
  };

  const handleStyleSelect = async (style: StylePreset) => {
    if (!sourceImage) return;

    setIsLoading(true);
    setError(null);
    setSelectedStyleId(style.id);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const generatedImageBase64 = await generateStyledImage(sourceImage, style.prompt);
      setResultImage(generatedImageBase64);
    } catch (err: any) {
      const errorMessage = err.message || 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      setSelectedStyleId(null);
    }
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `magic-style-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setResultImage(null);
    setError(null);
  };

  // Main App Interface
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-200 dark:shadow-purple-900/20">
              <Wand2 size={24} />
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">محول الأنماط السحري</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">مدعوم بواسطة Gemini</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl flex items-center gap-3 animate-fade-in" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center transition-colors duration-300">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-purple-200 dark:border-purple-900 border-t-purple-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="text-purple-600 animate-pulse" size={24} />
              </div>
            </div>
            <h2 className="mt-6 text-2xl font-bold text-slate-800 dark:text-white">جاري إبداع السحر...</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">يقوم الذكاء الاصطناعي برسم صورتك الآن</p>
          </div>
        )}

        <div className="grid md:grid-cols-1 gap-8">
          {/* Main Display Logic */}
          {!resultImage ? (
            <div className="space-y-8 animate-fade-in-up">
              {/* Uploader */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors duration-300">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-bold">1</span>
                  الصورة الأصلية
                </h2>
                <ImageUploader 
                  onImageSelect={handleImageSelect} 
                  selectedImage={sourceImage} 
                />
              </div>

              {/* Styles Grid (Only visible if image is selected) */}
              {sourceImage && (
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-2 mb-4">
                     <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-800 dark:text-slate-200">2</span>
                     <h2 className="text-xl font-bold text-slate-800 dark:text-white">اختر الأسلوب السحري</h2>
                  </div>
                  <StyleGrid 
                    onSelectStyle={handleStyleSelect} 
                    disabled={isLoading}
                  />
                </div>
              )}
            </div>
          ) : (
            /* Result View */
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="w-full lg:w-1/2 opacity-60 hover:opacity-100 transition-opacity">
                 <h3 className="text-sm font-bold text-slate-400 mb-2 text-center uppercase tracking-wider">الأصل</h3>
                 <img src={sourceImage || ''} alt="Original" className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700" />
              </div>
              <div className="w-full lg:w-1/2">
                <h3 className="text-sm font-bold text-purple-600 mb-2 text-center uppercase tracking-wider">النتيجة السحرية</h3>
                <ResultView 
                  resultImage={resultImage} 
                  onReset={handleReset}
                  onDownload={handleDownload}
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;