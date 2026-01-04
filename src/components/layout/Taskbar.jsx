import React, { useState, useEffect } from 'react';
import { useWindowContext } from '../../store/WindowManager';
import { format } from 'date-fns';
import { Monitor, SquareTerminal, Folder, FileText } from 'lucide-react';

const Taskbar = () => {
  const { windows, activeWindowId, focusWindow, minimizeWindow, openWindow } = useWindowContext();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWindowClick = (id) => {
    const win = windows.find(w => w.id === id);
    if (activeWindowId === id && !win.isMinimized) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-os-bg-dark/80 backdrop-blur-md border-t border-os-border flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
         {/* Start Button / Menu Trigger (Visual only for now) */}
         <button className="p-2 rounded hover:bg-white/10 transition-colors">
            <Monitor className="w-5 h-5 text-os-highlight" />
         </button>

         {/* Active Windows List */}
         <div className="flex items-center gap-1 pl-4 border-l border-os-border h-8">
            {windows.filter(w => w.isOpen).map((win) => {
               // Determine icon based on internal ID naming convention or passed prop
               // For now, simpler mapping
               return (
                 <button
                   key={win.id}
                   onClick={() => handleWindowClick(win.id)}
                   className={`
                     px-3 h-8 rounded flex items-center gap-2 transition-all text-xs font-medium max-w-[150px] truncate
                     ${activeWindowId === win.id && !win.isMinimized 
                        ? 'bg-os-accent/20 text-os-accent border-b-2 border-os-accent' 
                        : 'hover:bg-white/5 text-os-text/70 hover:text-os-text'}
                   `}
                 >
                   <span className="truncate">{win.title}</span>
                 </button>
               )
            })}
         </div>
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-4 text-xs font-mono text-os-text/80">
        <div className="hover:bg-white/5 px-2 py-1 rounded cursor-default">
           {format(currentTime, 'HH:mm')}
        </div>
        <div className="hover:bg-white/5 px-2 py-1 rounded cursor-default">
           {format(currentTime, 'MMM dd')}
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
