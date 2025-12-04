import React, { useState, useEffect } from 'react';
import { User, Briefcase, Cpu, Mail, Trash2, Camera } from 'lucide-react';
import { Window } from './components/Window';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { DesktopIcon } from './components/DesktopIcon';
import { Notepad } from './components/apps/Notepad';
import { Explorer } from './components/apps/Explorer';
import { SystemInfo } from './components/apps/SystemInfo';
import { Contact } from './components/apps/Contact';
import { CameraApp } from './components/apps/CameraApp';
import { AppConfig, WindowState } from './types';

// App Registry
const APPS: Record<string, AppConfig> = {
  about: {
    id: 'about',
    title: 'About Me - Notepad',
    icon: User,
    component: <Notepad />,
    width: 600,
    height: 500
  },
  projects: {
    id: 'projects',
    title: 'Projects - Explorer',
    icon: Briefcase,
    component: <Explorer />,
    width: 800,
    height: 600
  },
  skills: {
    id: 'skills',
    title: 'System Information',
    icon: Cpu,
    component: <SystemInfo />,
    width: 700,
    height: 550
  },
  contact: {
    id: 'contact',
    title: 'Contact - Message',
    icon: Mail,
    component: <Contact />,
    width: 600,
    height: 600
  },
  camera: {
    id: 'camera',
    title: 'AI Vision - Camera',
    icon: Camera,
    component: <CameraApp />,
    width: 700,
    height: 550
  }
};

const App: React.FC = () => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [highestZIndex, setHighestZIndex] = useState(10);
  const [isStartOpen, setIsStartOpen] = useState(false);

  // Initial Boot - open About me
  useEffect(() => {
    // Small delay to simulate OS load
    setTimeout(() => {
      openApp('about');
    }, 500);
  }, []);

  const openApp = (appId: string) => {
    const app = APPS[appId];
    if (!app) return;

    // Check if already open
    const existing = windows.find(w => w.appId === appId);
    if (existing) {
      if (existing.isMinimized) {
        setWindows(prev => prev.map(w => w.id === existing.id ? { ...w, isMinimized: false, zIndex: highestZIndex + 1 } : w));
      }
      setActiveWindowId(existing.id);
      setHighestZIndex(h => h + 1);
      return;
    }

    // Open new
    const newWindow: WindowState = {
      id: `${appId}-${Date.now()}`,
      appId,
      title: app.title,
      width: app.width || 600,
      height: app.height || 400,
      x: 50 + (windows.length * 30), // Cascade
      y: 50 + (windows.length * 30),
      zIndex: highestZIndex + 1,
      isMinimized: false,
      isMaximized: false
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(newWindow.id);
    setHighestZIndex(h => h + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const focusWindow = (id: string) => {
    if (activeWindowId === id) return;
    setActiveWindowId(id);
    setHighestZIndex(h => h + 1);
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: highestZIndex + 1 } : w));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    setActiveWindowId(null);
  };

  const maximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
    focusWindow(id);
  };

  const moveWindow = (id: string, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, x, y } : w));
  };

  const handleToggleStart = () => {
    setIsStartOpen(prev => !prev);
  };

  const handleDesktopClick = () => {
    if (isStartOpen) setIsStartOpen(false);
  };

  return (
    <div 
      className="vista-bg w-screen h-screen overflow-hidden relative"
      onClick={handleDesktopClick}
    >
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 grid grid-cols-1 gap-4 z-0">
        <DesktopIcon id="about" title="About Me" icon={User} onClick={() => openApp('about')} color="text-blue-200" />
        <DesktopIcon id="projects" title="Projects" icon={Briefcase} onClick={() => openApp('projects')} color="text-yellow-500" />
        <DesktopIcon id="skills" title="My Skills" icon={Cpu} onClick={() => openApp('skills')} color="text-gray-300" />
        <DesktopIcon id="camera" title="Camera" icon={Camera} onClick={() => openApp('camera')} color="text-purple-400" />
        <DesktopIcon id="contact" title="Contact" icon={Mail} onClick={() => openApp('contact')} color="text-blue-400" />
        <DesktopIcon id="recycle" title="Recycle Bin" icon={Trash2} onClick={() => {}} color="text-gray-400" />
      </div>

      {/* Windows Layer */}
      {windows.map(win => (
        <Window
          key={win.id}
          window={win}
          isActive={win.id === activeWindowId}
          onClose={closeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onMove={moveWindow}
        >
          {APPS[win.appId].component}
        </Window>
      ))}

      {/* UI Shell */}
      <StartMenu 
        isOpen={isStartOpen} 
        onClose={() => setIsStartOpen(false)} 
        onOpenApp={openApp} 
      />
      
      <Taskbar 
        windows={windows} 
        activeWindowId={activeWindowId} 
        onToggleStart={handleToggleStart}
        isStartOpen={isStartOpen}
        onWindowClick={(id) => {
          const win = windows.find(w => w.id === id);
          if (win?.isMinimized) {
            // Restore
            setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false } : w));
            focusWindow(id);
          } else if (activeWindowId === id) {
             // Minimize
             minimizeWindow(id);
          } else {
            // Focus
            focusWindow(id);
          }
        }}
      />
    </div>
  );
};

export default App;