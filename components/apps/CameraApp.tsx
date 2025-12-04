import React, { useEffect, useRef, useState } from 'react';
import { Camera, AlertCircle, RefreshCw } from 'lucide-react';

export const CameraApp: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setLoading(false);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Camera access denied or unavailable.");
        setLoading(false);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-black relative overflow-hidden select-none">
        {/* Toolbar */}
        <div className="h-10 bg-[#1e1e1e] flex items-center px-4 justify-between border-b border-gray-700 z-10 shrink-0">
            <div className="text-white text-xs font-sans tracking-wide">INTELLIGENT VISION SYSTEM v1.0</div>
            <div className="flex space-x-3 items-center">
                 <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-red-500 text-[10px] font-bold">LIVE</span>
                 </div>
            </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 relative flex items-center justify-center bg-[#050505]">
             {loading && <div className="text-white font-mono text-sm animate-pulse">Initializing Optical Sensors...</div>}
             {error && (
                 <div className="flex flex-col items-center text-red-400 p-8 text-center">
                     <AlertCircle size={48} className="mb-4 opacity-50" />
                     <p className="font-mono">{error}</p>
                     <p className="text-xs text-gray-500 mt-2">Please check browser permissions.</p>
                 </div>
             )}
             
             <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className={`w-full h-full object-cover transform scale-x-[-1] ${error ? 'hidden' : ''}`}
             />

             {/* Augmented Reality Overlay */}
             {!loading && !error && (
                 <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      {/* Scan Lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>

                      {/* Face Target Box */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-green-400/30 rounded-lg flex flex-col items-center justify-between p-2 shadow-[0_0_15px_rgba(74,222,128,0.2)] animate-pulse">
                           <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-green-400"></div>
                           <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-green-400"></div>
                           <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-green-400"></div>
                           <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-green-400"></div>
                           
                           {/* Target Info */}
                           <div className="mt-[-40px] bg-green-900/80 backdrop-blur-md border border-green-500/50 px-4 py-2 rounded text-center shadow-lg">
                               <p className="text-green-300 text-[10px] font-bold tracking-widest uppercase mb-0.5">Subject Identified</p>
                               <p className="text-white font-bold text-lg leading-tight tracking-wide drop-shadow-md glow-white">POTENTIAL EMPLOYER</p>
                           </div>

                           {/* Analysis Data */}
                           <div className="w-full mt-auto mb-[-60px] flex justify-between text-[10px] font-mono text-green-400 font-bold">
                                <div className="bg-black/60 px-2 py-1 rounded border border-green-500/30">
                                    MATCH: 98.4%<br/>
                                    ROLE: HIRING MANAGER
                                </div>
                                <div className="bg-black/60 px-2 py-1 rounded border border-green-500/30 text-right">
                                    STATUS: IMPRESSED<br/>
                                    ACTION: HIRE NOW
                                </div>
                           </div>
                      </div>

                      {/* Corner Data */}
                      <div className="absolute bottom-4 left-4 text-green-500/60 font-mono text-[10px]">
                          <p>ISO: 800</p>
                          <p>APERTURE: f/1.8</p>
                          <p>EXP: +0.7</p>
                      </div>
                      <div className="absolute top-4 right-4 text-green-500/60 font-mono text-[10px] text-right">
                          <p>AI ANALYSIS MODULE</p>
                          <p>STATUS: ACTIVE</p>
                      </div>
                 </div>
             )}
        </div>
        
        {/* Shutter Button / Controls */}
        <div className="h-20 bg-[#151515] border-t border-gray-700 flex items-center justify-center space-x-12 shrink-0 z-10">
            <button className="text-gray-500 hover:text-white transition-colors" title="Switch Mode">
                <RefreshCw size={18} />
            </button>
            
            <button className="w-14 h-14 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white hover:bg-white/10 active:scale-95 transition-all">
                <div className="w-11 h-11 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </button>

            <button className="text-gray-500 hover:text-white transition-colors" title="Gallery">
                <div className="w-5 h-5 border border-gray-500 rounded-sm bg-gray-800"></div>
            </button>
        </div>
    </div>
  );
};