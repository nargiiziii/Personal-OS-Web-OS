# Web OS Portfolio 🖥️

A fully interactive, cinematic web-based operating system built with React, Vite, and Tailwind CSS. This project simulates a modern desktop environment with draggable windows, a functional terminal, and interactive applications.

![Web OS Demo](/public/screenshot.png) *(Note: Add a screenshot here relative to your repo if available)*

## ✨ Features

- **Desktop Environment**: 
  - Draggable icons and windows.
  - Interactive taskbar with real-time clock and window switching.
  - Dynamic, "cyberpunk minimalist" aesthetic with neon accents.
  
- **Window Management**:
  - Open, close, minimize, and restore windows.
  - Automatic z-index handling (clicking brings to front).
  - Smooth animations using Framer Motion.

- **Applications**:
  - **📁 Files**: Browse project portfolios with detailed views and tech stack tags.
  - **📝 Notes**: Create, store, and delete personal notes (persisted via LocalStorage).
  - **💻 Terminal**: Functional command-line interface. Supports commands like:
    - `help`: List commands.
    - `projects`: Open the Files app.
    - `notes`: Open the Notes app.
    - `clear`: Clear history.

## 🛠️ Tech Stack

- **Core**: [React 18+](https://react.dev/), [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom "Graphite & Neon" theme)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Interactions**: [React Draggable](https://github.com/react-grid-layout/react-draggable)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project folder.
   
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal).

## 🎨 Customization

### Theme Colors
Modify `tailwind.config.js` to adjust the color palette:
- `os-bg`: Main background color.
- `os-accent`: Primary accent color (default: Pastel Purple).
- `os-highlight`: Secondary highlight color (default: Cyan).

### Adding Projects
Edit `src/data/projects.js` to add your own portfolio items:
```javascript
export const projects = [
  {
    id: 'my-new-project',
    title: 'My Awesome App',
    description: '...',
    tech: ['React', 'Node.js'],
    // ...
  }
];
```

## 📄 License

This project is open source and available for personal and commercial use.
