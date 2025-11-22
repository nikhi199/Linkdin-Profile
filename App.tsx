import React, { useState, useCallback } from 'react';
import { UploadArea } from './components/UploadArea';
import { ConfigurationPanel } from './components/ConfigurationPanel';
import { LoadingState } from './components/LoadingState';
import { fileToBase64, generateProfessionalPhoto } from './services/gemini';
import { ShirtStyle, BackgroundStyle } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [shirt, setShirt] = useState<ShirtStyle>(ShirtStyle.WHITE_FORMAL);
  const [background, setBackground] = useState<BackgroundStyle>(BackgroundStyle.OFFICE_BLUR);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback(async (file: File) => {
    try {
      setError(null);
      const base64 = await fileToBase64(file);
      setOriginalImage(base64);
      setGeneratedImage(null); // Reset generated image on new upload
    } catch (err) {
      setError("Failed to load image. Please try another file.");
    }
  }, []);

  const handleGenerate = async () => {
    if (!originalImage) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await generateProfessionalPhoto(originalImage, shirt, background);
      setGeneratedImage(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'professional-profile-photo.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">P</div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">ProFile<span className="text-blue-600">AI</span></h1>
          </div>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600">
            Powered by Gemini
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Intro */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Upgrade your <span className="text-blue-600">LinkedIn</span> Presence
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Upload your casual photo and let our AI dress you in professional attire with a perfect background.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input & Controls */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Upload Section */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-semibold mb-4">1. Upload Photo</h3>
               {!originalImage ? (
                 <UploadArea onImageSelected={handleImageSelect} />
               ) : (
                 <div className="relative group">
                    <img 
                      src={originalImage} 
                      alt="Original" 
                      className="w-full h-64 object-cover rounded-xl border border-slate-200"
                    />
                    <button 
                      onClick={() => {
                        setOriginalImage(null);
                        setGeneratedImage(null);
                      }}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all"
                      title="Remove image"
                    >
                      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                 </div>
               )}
            </div>

            {/* Configuration Section */}
            {originalImage && (
              <div className="animate-fade-in-up">
                <ConfigurationPanel 
                  selectedShirt={shirt}
                  selectedBackground={background}
                  onShirtChange={setShirt}
                  onBackgroundChange={setBackground}
                  onGenerate={handleGenerate}
                  disabled={isLoading}
                />
              </div>
            )}
          </div>

          {/* Right Column: Result */}
          <div className="lg:col-span-7">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[500px] flex flex-col">
               <h3 className="text-lg font-semibold mb-4">2. Professional Result</h3>
               
               <div className="flex-1 bg-slate-50 rounded-xl border border-slate-100 overflow-hidden relative flex items-center justify-center">
                 
                 {isLoading ? (
                   <LoadingState />
                 ) : generatedImage ? (
                   <div className="relative w-full h-full group">
                     <img 
                       src={generatedImage} 
                       alt="Generated Professional" 
                       className="w-full h-full object-contain"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                        {/* Hover overlay content if needed */}
                     </div>
                   </div>
                 ) : originalImage ? (
                   <div className="text-center p-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-200 mb-4 text-slate-400">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-medium text-slate-700">Ready to Transform</h4>
                      <p className="text-slate-500 max-w-xs mx-auto mt-2">Select your preferences on the left and click Generate.</p>
                   </div>
                 ) : (
                   <div className="text-center p-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-200 mb-4 text-slate-400">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-slate-400 font-medium">Upload a photo to start</p>
                   </div>
                 )}
               </div>

               {/* Action Bar */}
               {generatedImage && !isLoading && (
                 <div className="mt-6 flex justify-end space-x-4 animate-fade-in">
                    <button 
                      onClick={() => setGeneratedImage(null)}
                      className="px-6 py-2.5 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                    >
                      Discard
                    </button>
                    <button 
                      onClick={handleDownload}
                      className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-md hover:shadow-lg transition-all flex items-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download Photo
                    </button>
                 </div>
               )}

               {error && (
                 <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-start">
                   <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                   <span>{error}</span>
                 </div>
               )}
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;