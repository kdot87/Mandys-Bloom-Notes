
import React, { useState } from 'react';
import { AppStage } from './types';
import RosePetals from './components/RosePetals';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.GREETING);
  const [isBlooming, setIsBlooming] = useState(false);

  const handleBloom = () => {
    setIsBlooming(true);
    // Short delay to allow initial tap animation before transition
    setTimeout(() => {
      setStage(AppStage.BLOOMING);
    }, 300);
  };

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 transition-all duration-1000 overflow-hidden cursor-pointer select-none"
      onClick={stage === AppStage.GREETING ? handleBloom : undefined}
      style={{ 
        background: 'radial-gradient(circle, #fff0f3 0%, #ffccd5 100%)' 
      }}
    >
      {/* Turbo Bloom Particles */}
      {stage === AppStage.BLOOMING && <RosePetals burst={true} />}

      <main className="z-20 text-center max-w-4xl w-full">
        {stage === AppStage.GREETING ? (
          <div 
            className={`transition-all duration-500 transform ${isBlooming ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`}
          >
            <div className="space-y-6">
              <span className="text-8xl md:text-9xl block animate-bounce drop-shadow-2xl">
                🧸
              </span>
              
              <div className="bg-white/95 backdrop-blur-md p-10 rounded-[40px] border-[4px] border-rose-500 shadow-[0_25px_60px_rgba(255,77,109,0.35)]">
                <h1 className="text-rose-600 text-5xl md:text-6xl font-romantic font-bold mb-2">
                  For Mandy,
                </h1>
                <p className="text-rose-400 text-xl font-medium tracking-wide">
                  The prettiest girl ever...
                </p>
                <p className="text-4xl md:text-5xl font-romantic text-rose-700 mt-6 font-bold">
                  I love you, Princess
                </p>
                <div className="mt-10 pt-4 border-t border-rose-100 text-rose-300 text-sm font-bold uppercase tracking-[0.2em] animate-pulse">
                  ❤ Tap for a Surprise ❤
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-in zoom-in-50 fade-in duration-1000">
             <div className="flex flex-col items-center gap-4">
               <span className="text-8xl md:text-9xl drop-shadow-2xl animate-pulse">👑</span>
               <div className="space-y-6">
                <h2 className="text-rose-800 font-romantic text-6xl md:text-8xl font-bold drop-shadow-sm">
                  Hope you have a lovely day!
                </h2>
                <p className="text-rose-600 font-romantic text-5xl md:text-6xl font-bold">
                  Love you, Princess
                </p>
               </div>
             </div>
            
            <div className="pt-8">
              <div className="flex justify-center gap-12 text-6xl md:text-7xl animate-bounce">
                <span className="drop-shadow-lg">🌹</span>
                <span className="drop-shadow-lg">💖</span>
                <span className="drop-shadow-lg">✨</span>
              </div>
              
              <p className="mt-12 text-rose-400/60 font-bold text-2xl uppercase tracking-[0.4em]">
                Mandy ❤ Forever
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Royal Atmosphere Decoration */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute top-10 left-10 text-9xl rotate-12">🏰</div>
        <div className="absolute bottom-10 right-10 text-9xl -rotate-12">👑</div>
        <div className="absolute top-1/3 right-12 text-8xl rotate-45">💖</div>
        <div className="absolute bottom-1/3 left-12 text-7xl -rotate-45">✨</div>
      </div>
    </div>
  );
};

export default App;
