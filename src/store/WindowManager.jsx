import React, { createContext, useContext, useState, useCallback } from 'react';

const WindowContext = createContext();

export const useWindowContext = () => useContext(WindowContext);

export const WindowProvider = ({ children }) => {
  const [windows, setWindows] = useState([]); // { id, title, component, isOpen, isMinimized, zIndex }
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [maxZIndex, setMaxZIndex] = useState(10);

  const openWindow = useCallback((id, title, component) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        if (!existing.isOpen) {
          return prev.map((w) => w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: maxZIndex + 1 } : w);
        }
        return prev;
      }
      return [...prev, { id, title, component, isOpen: true, isMinimized: false, zIndex: maxZIndex + 1 }];
    });
    setActiveWindowId(id);
    setMaxZIndex((z) => z + 1);
  }, [maxZIndex]);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, isOpen: false } : w));
    if (activeWindowId === id) setActiveWindowId(null);
  }, [activeWindowId]);

  const focusWindow = useCallback((id) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, zIndex: maxZIndex + 1, isMinimized: false } : w));
    setActiveWindowId(id);
    setMaxZIndex((z) => z + 1);
  }, [maxZIndex]);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, isMinimized: true } : w));
    if (activeWindowId === id) setActiveWindowId(null);
  }, [activeWindowId]);

  return (
    <WindowContext.Provider value={{ windows, activeWindowId, openWindow, closeWindow, focusWindow, minimizeWindow }}>
      {children}
    </WindowContext.Provider>
  );
};
