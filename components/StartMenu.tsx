import React from 'react';
import { User, Power, Lock, Search, ChevronRight, Briefcase, Mail, Cpu, Globe, Camera } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (appId: string) => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onClose, onOpenApp }) => {
  if (!isOpen) return null;

  const handleAppClick = (appId: string) => {
    onOpenApp(appId);
    onClose();
  };

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div 
      className="absolute bottom-12 left-0 w-[400px] h-[550px] bg-[#1a1a1a]/95 backdrop-blur-xl border border-white/20 rounded-tr-lg shadow-[0_0_20px_rgba(0,0,0,0.8)] z-50 flex flex-col overflow-hidden text-white font-sans animate-in slide-in-from-bottom-10 fade-in duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Section - User Image */}
      <div className="absolute -top-8 right-6 w-16 h-16 bg-white rounded-md border-2 border-white/40 shadow-lg flex items-center justify-center overflow-hidden z-10">
         <img src="https://picsum.photos/200" alt="User" className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-1 overflow-hidden mt-2">
        {/* Left Column - Pinned Apps */}
        <div className="w-3/5 bg-white p-2 text-gray-800 flex flex-col rounded-tr-lg m-1 mb-12 mr-0 shadow-inner overflow-y-auto">
          
          <div className="space-y-1">
             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleAppClick('about')}>
                <User className="w-8 h-8 mr-3 text-gray-600 group-hover:text-blue-600" />
                <div>
                  <div className="font-bold text-sm">About Me</div>
                  <div className="text-[10px] text-gray-500">Full Stack Developer</div>
                </div>
             </div>

             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleAppClick('projects')}>
                <Briefcase className="w-8 h-8 mr-3 text-yellow-600" />
                <div>
                  <div className="font-bold text-sm">Projects</div>
                  <div className="text-[10px] text-gray-500">My Portfolio Work</div>
                </div>
             </div>

             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleAppClick('skills')}>
                <Cpu className="w-8 h-8 mr-3 text-blue-600" />
                <div>
                  <div className="font-bold text-sm">Skills & Tech</div>
                  <div className="text-[10px] text-gray-500">System Information</div>
                </div>
             </div>

             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleAppClick('camera')}>
                <Camera className="w-8 h-8 mr-3 text-purple-600" />
                <div>
                  <div className="font-bold text-sm">Camera</div>
                  <div className="text-[10px] text-gray-500">AI Vision System</div>
                </div>
             </div>

             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleAppClick('contact')}>
                <Mail className="w-8 h-8 mr-3 text-blue-400" />
                <div>
                  <div className="font-bold text-sm">Contact</div>
                  <div className="text-[10px] text-gray-500">Email & Socials</div>
                </div>
             </div>
             
             <div className="my-2 border-t border-gray-200" />

             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleSocialClick(SOCIAL_LINKS.github)}>
                <Globe className="w-6 h-6 mr-3 text-gray-700" />
                <span className="text-sm">GitHub</span>
             </div>
             <div className="p-2 hover:bg-blue-100 rounded flex items-center cursor-pointer group transition-colors" onClick={() => handleSocialClick(SOCIAL_LINKS.linkedin)}>
                <Globe className="w-6 h-6 mr-3 text-blue-700" />
                <span className="text-sm">LinkedIn</span>
             </div>
          </div>
          
          <div className="mt-auto pt-2 flex items-center text-gray-500 hover:text-gray-800 cursor-pointer p-1">
             <span className="font-bold text-xs">All Programs</span>
             <ChevronRight size={14} className="ml-auto bg-gray-200 rounded-full p-0.5" />
          </div>

        </div>

        {/* Right Column - System Links */}
        <div className="w-2/5 p-3 pr-4 text-xs space-y-3 text-white/90">
           <div className="hover:bg-white/10 p-1 rounded cursor-pointer font-bold flex items-center" onClick={() => handleAppClick('about')}>
              <span className="text-blue-200 font-bold mr-2 text-sm">Nathnael</span>
           </div>
           
           <div className="space-y-1">
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer" onClick={() => handleAppClick('projects')}>Documents</div>
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer">Pictures</div>
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer">Music</div>
           </div>

           <div className="border-t border-white/20 my-2" />
           
           <div className="space-y-1">
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer" onClick={() => handleAppClick('projects')}>Computer</div>
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer">Network</div>
           </div>

           <div className="border-t border-white/20 my-2" />

           <div className="space-y-1">
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer" onClick={() => handleAppClick('skills')}>Control Panel</div>
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer">Default Programs</div>
             <div className="hover:bg-white/10 p-1 rounded cursor-pointer">Help and Support</div>
           </div>
        </div>
      </div>

      {/* Bottom Bar - Search and Power */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-[#2d3e50] to-[#1a2632] flex items-center px-4 space-x-4 border-t border-white/10">
         <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Start Search" 
              className="w-full bg-white/10 border border-white/20 rounded-sm px-2 py-1 pl-8 text-white text-xs focus:outline-none focus:bg-white focus:text-black italic placeholder-white/50"
            />
            <Search size={12} className="absolute left-2 top-1.5 text-white/50" />
         </div>

         <div className="flex items-center space-x-1">
             <button className="bg-[#e99f4d] hover:bg-[#f2b975] text-white p-1.5 rounded-sm border border-white/20 shadow-md transition-colors">
                <Power size={14} />
             </button>
             <button className="bg-[#2a4d6e] hover:bg-[#3a658f] text-white p-1.5 rounded-sm border border-white/20 shadow-md transition-colors">
                <Lock size={14} />
             </button>
         </div>
      </div>
    </div>
  );
};