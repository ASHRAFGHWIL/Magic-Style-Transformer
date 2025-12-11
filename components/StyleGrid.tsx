import React from 'react';
import { STYLE_PRESETS } from '../constants';
import { StylePreset } from '../types';
import { Palette } from 'lucide-react';

interface StyleGridProps {
  onSelectStyle: (style: StylePreset) => void;
  disabled: boolean;
}

export const StyleGrid: React.FC<StyleGridProps> = ({ onSelectStyle, disabled }) => {
  return (
    <div className="w-full mt-8">
      <div className="flex items-center gap-2 mb-6">
        <Palette className="text-purple-600" size={24} />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">اختر نمطاً فنياً</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STYLE_PRESETS.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelectStyle(style)}
            disabled={disabled}
            className={`
              group relative overflow-hidden rounded-xl aspect-square text-right transition-all duration-300
              hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-800
              ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer transform hover:-translate-y-1'}
            `}
          >
            {/* Background Image/Thumbnail */}
            <img 
              src={style.thumbnailUrl} 
              alt={style.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Content */}
            <div className="absolute bottom-0 right-0 left-0 p-4 text-white">
              <h3 className="font-bold text-lg mb-1">{style.name}</h3>
              <p className="text-xs text-slate-200 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                {style.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};