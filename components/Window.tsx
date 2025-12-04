import React, { useState, useEffect, useRef } from 'react';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { WindowState } from '../types';

interface WindowProps {
  window: WindowState;
  isActive: boolean;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({
  window,
  isActive,
  onClose,
  onFocus,
  onMinimize,
  onMaximize,
  onMove,
  children
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const titleBarRef = useRef<HTMLDivElement>(null);

  // Simple drag implementation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onMove(window.id, e.clientX - dragOffset.x, e.clientY - dragOffset.y);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, onMove, window.id]);

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus(window.id);
    // Only drag if clicking title bar and not maximized
    if (titleBarRef.current?.contains(e.target as Node) && !window.isMaximized) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - window.x,
        y: e.clientY - window.y
      });
    }
  };

  if (window.isMinimized) return null;

  const activeStyle = isActive 
    ? "border-opacity-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-black/80" 
    : "border-opacity-30 shadow-md bg-black/60 opacity-90";

  return (
    <div
      className={`absolute flex flex-col rounded-t-lg overflow-hidden border-[1px] border-white/20 backdrop-blur-md transition-shadow duration-200 ${activeStyle}`}
      style={{
        left: window.isMaximized ? 0 : window.x,
        top: window.isMaximized ? 0 : window.y,
        width: window.isMaximized ? '100%' : window.width,
        height: window.isMaximized ? 'calc(100% - 48px)' : window.height, // 48px is taskbar height
        zIndex: window.zIndex,
        transition: isDragging ? 'none' : 'width 0.2s, height 0.2s, top 0.2s, left 0.2s'
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Title Bar (Glassy) */}
      <div 
        ref={titleBarRef}
        className={`h-8 flex items-center justify-between px-2 select-none ${isActive ? 'bg-gradient-to-b from-white/30 to-transparent' : 'bg-white/10'}`}
        onDoubleClick={() => onMaximize(window.id)}
      >
        <div className="flex items-center text-white/90 text-sm font-semibold shadow-black drop-shadow-md truncate max-w-[70%]">
          <span className="mr-2 opacity-80 filter drop-shadow-md">
            {/* Generic Icon if needed, simplified */}
            <div className="w-4 h-4 rounded-sm bg-gradient-to-br from-blue-400 to-blue-600 border border-white/50" />
          </span>
          <span style={{ textShadow: '0 0 5px rgba(0,0,0,0.8)' }}>{window.title}</span>
        </div>
        
        {/* Window Controls */}
        <div className="flex items-center space-x-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(window.id); }}
            className="w-6 h-5 flex items-center justify-center rounded-sm hover:bg-white/20 text-white/80 transition-colors"
          >
            <Minus size={12} strokeWidth={3} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onMaximize(window.id); }}
            className="w-6 h-5 flex items-center justify-center rounded-sm hover:bg-white/20 text-white/80 transition-colors"
          >
            {window.isMaximized ? <Square size={10} strokeWidth={3} /> : <Maximize2 size={10} strokeWidth={3} />}
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(window.id); }}
            className="w-10 h-5 flex items-center justify-center rounded-sm bg-red-500/0 hover:bg-[#e81123] text-white/80 hover:text-white transition-colors shadow-inner"
          >
            <X size={14} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Window Content - White background usually */}
      <div className="flex-1 relative overflow-hidden bg-white border-t border-white/30 mx-1 mb-1 rounded-b-sm shadow-inner">
        {children}
      </div>
    </div>
  );
};
