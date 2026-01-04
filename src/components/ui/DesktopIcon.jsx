import React from 'react';
import { clsx } from 'clsx';

const DesktopIcon = ({ id, label, icon: Icon, onOpen }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-2 w-24 h-24 rounded-lg hover:bg-white/10 cursor-pointer group transition-all"
      onDoubleClick={() => onOpen(id)}
    >
      <div className="w-12 h-12 flex items-center justify-center group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.5)] transition-all duration-200">
        <Icon className="w-10 h-10 text-os-highlight group-hover:text-os-accent" />
      </div>
      <span className="mt-2 text-xs text-center text-os-text font-medium bg-black/50 px-2 py-0.5 rounded shadow-sm group-hover:text-white">
        {label}
      </span>
    </div>
  );
};

export default DesktopIcon;
