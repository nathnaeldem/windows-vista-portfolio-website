import React, { useState, useEffect } from 'react';
import { WindowState } from '../types';
import { Wifi, Volume2 } from 'lucide-react';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onToggleStart: () => void;
  isStartOpen: boolean;
  onWindowClick: (id: string) => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({ 
  windows, 
  activeWindowId, 
  onToggleStart, 
  isStartOpen,
  onWindowClick 
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-10 bg-black/60 backdrop-blur-md z-50 flex items-center justify-between px-1 border-t border-white/30 shadow-[0_-5px_10px_rgba(0,0,0,0.5)]">
      
      {/* Start Button */}
      <div className="relative group z-50">
         <button 
           onClick={(e) => { e.stopPropagation(); onToggleStart(); }}
           className={`relative w-10 h-10 -mt-2 rounded-full flex items-center justify-center transition-all duration-300 ${isStartOpen ? 'brightness-125 shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'hover:brightness-110'}`}
         >
            {/* Simple CSS orb simulation */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1f5a8a] via-[#1a4469] to-[#0c263d] border-[1px] border-[#3e82b8] shadow-inner flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[50%] bg-gradient-to-b from-white/40 to-transparent rounded-t-full"></div>
                {/* Windows Flag approximation */}
                <div className="grid grid-cols-2 gap-[1px] opacity-90 transform rotate-6">
                    <div className="w-2 h-2 bg-[#e65a0e] rounded-tl-[1px]"></div>
                    <div className="w-2 h-2 bg-[#7eb61a] rounded-tr-[1px]"></div>
                    <div className="w-2 h-2 bg-[#1795cf] rounded-bl-[1px]"></div>
                    <div className="w-2 h-2 bg-[#ffb900] rounded-br-[1px]"></div>
                </div>
            </div>
         </button>
      </div>

      {/* Taskbar Items (Open Windows) */}
      <div className="flex-1 flex items-center px-4 space-x-1 overflow-x-auto">
        {windows.map(win => (
          <button
            key={win.id}
            onClick={() => onWindowClick(win.id)}
            className={`
               max-w-[160px] w-full h-8 px-2 flex items-center rounded-[3px] border border-white/10 shadow-sm transition-all
               ${win.id === activeWindowId && !win.isMinimized
                 ? 'bg-gradient-to-b from-white/30 to-white/10 border-white/30 shadow-[inset_0_0_5px_rgba(255,255,255,0.3)]' 
                 : 'bg-white/5 hover:bg-white/20 hover:border-white/20'}
            `}
          >
             <div className="w-4 h-4 rounded-sm bg-gradient-to-br from-blue-400 to-blue-600 border border-white/50 mr-2 flex-shrink-0" />
             <span className="text-white text-xs truncate shadow-black drop-shadow-md text-left">{win.title}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="bg-[#0f1820]/60 h-full flex items-center px-3 space-x-3 border-l border-white/10 rounded-l-md ml-2">
         <Wifi size={14} className="text-white/80" />
         <Volume2 size={14} className="text-white/80" />
         
         <div className="flex flex-col items-center justify-center text-white/90 text-[10px] leading-tight w-16 text-center">
            <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            <span>{time.toLocaleDateString()}</span>
         </div>
      </div>
    </div>
  );
};
