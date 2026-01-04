import React, { useState, useEffect, useRef } from 'react';
import { useWindowContext } from '../store/WindowManager';
import { projects } from '../data/projects';
import Files from './Files';
import Notes from './Notes';

const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', content: 'Welcome to Web OS v1.0.0' },
    { type: 'output', content: 'Type "help" for available commands.' },
  ]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const { openWindow } = useWindowContext();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const args = trimmed.split(' ');
    const command = args[0];
    
    let response = [];

    switch (command) {
      case 'help':
        response = [
          'Available commands:',
          '  help      - Show this help message',
          '  clear     - Clear terminal history',
          '  projects  - Open Projects window',
          '  notes     - Open Notes window',
          '  about     - About this system',
          '  contact   - Show contact info',
          '  echo [txt]- Echo text'
        ];
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'projects':
        openWindow('files', 'Files', <Files />);
        response = ['Opening project files...'];
        break;
      case 'notes':
        openWindow('notes', 'Notes', <Notes />);
        response = ['Opening notes...'];
        break;
      case 'about':
        response = [
          'Web OS Concept',
          'Built with React, Tailwind CSS, and Framer Motion.',
          'Designed to simulate a modern desktop environment.'
        ];
        break;
      case 'contact':
        response = ['Email: contact@example.com', 'GitHub: github.com/example'];
        break;
      case 'echo':
        response = [args.slice(1).join(' ')];
        break;
      case '':
        break;
      default:
        response = [`Command not found: ${command}`];
    }

    setHistory(prev => [
      ...prev, 
      { type: 'input', content: cmd },
      ...response.map(line => ({ type: 'output', content: line }))
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div 
      className="h-full bg-black/90 p-4 font-mono text-sm text-green-400 overflow-hidden flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar" ref={scrollRef}>
        {history.map((line, i) => (
          <div key={i} className={`${line.type === 'input' ? 'text-blue-400 mt-2' : 'text-green-400/90'}`}>
            {line.type === 'input' ? '> ' : ''}{line.content}
          </div>
        ))}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-blue-400">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-transparent border-none outline-none flex-1 text-green-400 placeholder-green-400/30"
            autoFocus
            spellCheck="false"
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;
