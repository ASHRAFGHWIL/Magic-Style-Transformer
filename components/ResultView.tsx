import React from 'react';
import { Download, RefreshCw, X } from 'lucide-react';

interface ResultViewProps {
  resultImage: string;
  onReset: () => void;
  onDownload: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ resultImage, onReset, onDownload }) => {
  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-fade-in transition-colors duration-300">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          تم توليد الصورة بنجاح!
        </h3>
        <button 
          onClick={onReset}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="p-6 flex flex-col items-center">
        <div className="relative rounded-lg overflow-hidden shadow-md mb-6 w-full max-w-md bg-slate-100 dark:bg-slate-800">
          <img 
            src={resultImage} 
            alt="Generated Art" 
            className="w-full h-auto object-contain"
          />
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 w-full">
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-200 dark:shadow-none"
          >
            <Download size={20} />
            تحميل الصورة
          </button>
          
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw size={20} />
            توليد صورة أخرى
          </button>
        </div>
      </div>
    </div>
  );
};