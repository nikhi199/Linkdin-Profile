import React from 'react';

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 bg-white rounded-2xl shadow-sm border border-slate-100">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        
        {/* Inner pulse */}
        <div className="absolute inset-4 bg-blue-50 rounded-full animate-pulse"></div>
      </div>
      
      <h3 className="mt-6 text-xl font-semibold text-slate-800">Generating Professional Profile</h3>
      <p className="mt-2 text-slate-500 text-center max-w-xs">
        We are ironing the shirt and setting up the lighting...
      </p>
      
      <div className="mt-6 w-full max-w-md bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div className="h-full bg-blue-600 animate-[progress_2s_ease-in-out_infinite] w-1/3 rounded-full"></div>
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          50% { width: 50%; }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};