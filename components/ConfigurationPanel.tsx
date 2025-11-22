import React from 'react';
import { ShirtStyle, BackgroundStyle } from '../types';

interface ConfigurationPanelProps {
  selectedShirt: ShirtStyle;
  selectedBackground: BackgroundStyle;
  onShirtChange: (style: ShirtStyle) => void;
  onBackgroundChange: (style: BackgroundStyle) => void;
  onGenerate: () => void;
  disabled: boolean;
}

export const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({
  selectedShirt,
  selectedBackground,
  onShirtChange,
  onBackgroundChange,
  onGenerate,
  disabled
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Select Outfit</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(ShirtStyle).map((style) => (
            <button
              key={style}
              onClick={() => onShirtChange(style)}
              disabled={disabled}
              className={`p-3 text-left text-sm rounded-lg border transition-all
                ${selectedShirt === style 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 font-medium ring-1 ring-blue-600' 
                  : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Select Background</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(BackgroundStyle).map((style) => (
            <button
              key={style}
              onClick={() => onBackgroundChange(style)}
              disabled={disabled}
              className={`p-3 text-left text-sm rounded-lg border transition-all
                ${selectedBackground === style 
                  ? 'border-purple-600 bg-purple-50 text-purple-700 font-medium ring-1 ring-purple-600' 
                  : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={disabled}
        className={`w-full py-4 px-6 rounded-xl flex items-center justify-center space-x-2 font-bold text-white text-lg shadow-lg transform transition-all
          ${disabled 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.02] active:scale-[0.98]'
          }`}
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <span>Generate Profile Photo</span>
      </button>
    </div>
  );
};