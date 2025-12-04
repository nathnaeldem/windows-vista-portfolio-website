import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DesktopIconProps {
  id: string;
  title: string;
  icon: LucideIcon;
  onClick: (id: string) => void;
  color?: string;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ id, title, icon: Icon, onClick, color = "text-blue-500" }) => {
  return (
    <div 
      className="group flex flex-col items-center justify-center w-24 p-2 rounded hover:bg-white/10 border border-transparent hover:border-white/10 cursor-pointer transition-colors"
      onDoubleClick={() => onClick(id)}
    >
      <div className={`w-12 h-12 mb-1 filter drop-shadow-lg ${color} relative`}>
         <Icon className="w-full h-full stroke-1 fill-current opacity-90" />
         {/* Glossy overlay effect for icon */}
         <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-lg pointer-events-none"></div>
      </div>
      <span 
        className="text-white text-xs text-center font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] px-1 rounded group-hover:bg-[#306893]/80"
        style={{ textShadow: '0 0 4px black' }}
      >
        {title}
      </span>
    </div>
  );
};
