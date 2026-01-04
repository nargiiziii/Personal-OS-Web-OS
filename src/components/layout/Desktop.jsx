import React from 'react';
import { useWindowContext } from '../../store/WindowManager';
import Taskbar from './Taskbar';
import Window from '../ui/Window';
import DesktopIcon from '../ui/DesktopIcon';
import Files from '../../apps/Files';
import Notes from '../../apps/Notes';
import Terminal from '../../apps/Terminal';
import { Folder, FileText, SquareTerminal, Ghost } from 'lucide-react';

const Desktop = () => {
  const { windows, openWindow } = useWindowContext();

  // App Registry
  const apps = [
    { id: 'files', title: 'Files', icon: Folder, component: <Files /> },
    { id: 'notes', title: 'Notes', icon: FileText, component: <Notes /> },
    { id: 'terminal', title: 'Terminal', icon: SquareTerminal, component: <Terminal /> },
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-os-bg to-os-bg-dark overflow-hidden selection:bg-os-accent/30">
      {/* Background Decor (Optional glow) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-os-accent/5 blur-[100px] rounded-full" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-os-highlight/5 blur-[100px] rounded-full" />
      </div>

      {/* Desktop Icons Grid */}
      <div className="absolute inset-0 p-4 grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] grid-rows-[repeat(auto-fill,minmax(100px,1fr))] gap-4 content-start items-start justify-items-start z-0">
        {apps.map((app) => (
          <DesktopIcon
            key={app.id}
            id={app.id}
            label={app.title}
            icon={app.icon}
            onOpen={() => openWindow(app.id, app.title, app.component)}
          />
        ))}
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 pointer-events-none z-10">
         {windows.map((win) => (
           // Windows need pointer events enabled
           <div key={win.id} className="pointer-events-auto contents">
             <Window 
                id={win.id} 
                title={win.title} 
                isOpen={win.isOpen} 
                isMinimized={win.isMinimized} 
                zIndex={win.zIndex}
             >
               {win.component}
             </Window>
           </div>
         ))}
      </div>

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
};

export default Desktop;
