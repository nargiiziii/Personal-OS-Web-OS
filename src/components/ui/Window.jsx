import React from 'react';
import Draggable from 'react-draggable';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Sparkles } from 'lucide-react';
import { useWindowContext } from '../../store/WindowManager';

const Window = ({ id, title, children, isOpen, isMinimized, zIndex }) => {
  const { closeWindow, focusWindow, minimizeWindow } = useWindowContext();

  const nodeRef = React.useRef(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <Draggable
          handle=".window-header"
          bounds="parent"
          onMouseDown={() => focusWindow(id)}
          nodeRef={nodeRef} 
        >
          <motion.div
            ref={nodeRef}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={isMinimized 
              ? { scale: 0.5, opacity: 0, y: 200, transition: { duration: 0.3 } } 
              : { scale: 1, opacity: 1, y: 0 }
            }
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`absolute rounded-lg shadow-2xl overflow-hidden bg-os-dark/95 border border-os-border backdrop-blur-md flex flex-col ${isMinimized ? 'pointer-events-none' : ''}`}
            style={{ 
              zIndex,
              width: 'min(800px, 90vw)',
              height: 'min(600px, 80vh)',
              boxShadow: '0 0 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)'
            }}
            onClick={() => focusWindow(id)}
          >
            {/* Window Header */}
            <div className={`window-header h-10 bg-os-bg-dark border-b border-os-border flex items-center justify-between px-3 select-none cursor-default active:cursor-grabbing`}>
              <div className="flex items-center gap-2">
                 <Sparkles className="w-4 h-4 text-os-accent opacity-70" />
                 <span className="text-sm font-medium text-os-text tracking-wide">{title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors group"
                >
                  <Minus className="w-3 h-3 text-os-text/70 group-hover:text-white" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
                  className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded-full transition-colors group"
                >
                  <X className="w-3 h-3 text-os-text/70 group-hover:text-red-400 py-0" />
                </button>
              </div>
            </div>

            {/* Window Content */}
            <div className="flex-1 overflow-auto p-4 custom-scrollbar text-os-text">
              {children}
            </div>
            
            {/* Status Bar (Optional) */}
            <div className="h-6 bg-os-bg border-t border-os-border flex items-center px-3 text-[10px] text-os-text/50">
               {id} • Ready
            </div>
          </motion.div>
        </Draggable>
      )}
    </AnimatePresence>
  );
};

export default Window;
