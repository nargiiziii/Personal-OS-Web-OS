import React from 'react';
import { WindowProvider } from './store/WindowManager';
import Desktop from './components/layout/Desktop';

function App() {
  return (
    <WindowProvider>
      <Desktop />
    </WindowProvider>
  );
}

export default App;
