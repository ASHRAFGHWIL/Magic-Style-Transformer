import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  selectedImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const handleDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-2xl transition-all duration-300 overflow-hidden ${
          selectedImage 
            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/10' 
            : 'border-slate-300 dark:border-slate-700 hover:border-purple-400 dark:hover:border-purple-500 bg-white dark:bg-slate-800'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        <div className="flex flex-col items-center justify-center p-8 min-h-[300px] text-center">
          {selectedImage ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={selectedImage} 
                alt="Original" 
                className="max-h-[400px] w-auto object-contain rounded-lg shadow-sm"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg pointer-events-none">
                <p className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">انقر لتغيير الصورة</p>
              </div>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Upload size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2 transition-colors">اختر صورة أو قم بسحبها هنا</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-xs transition-colors">
                يدعم JPG, PNG. يفضل استخدام صور واضحة للحصول على أفضل النتائج.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};