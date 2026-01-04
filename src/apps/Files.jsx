import React, { useState } from 'react';
import { projects } from '../data/projects';
import { FileCode, ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Files = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="h-full flex flex-col relative">
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-4 grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-4"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                role="button"
                tabIndex={0}
              >
                <div className="w-16 h-16 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800 shadow-lg group-hover:from-os-accent group-hover:to-purple-900 transition-all duration-300">
                  <FileCode className="w-8 h-8 text-white/50 group-hover:text-white" />
                </div>
                <span className="text-xs text-center font-medium text-os-text group-hover:text-white truncate w-full">
                  {project.title}
                </span>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col h-full"
          >
             {/* Toolbar */}
             <div className="h-12 border-b border-os-border flex items-center px-4 gap-4 bg-os-bg/50">
               <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 text-xs font-medium"
               >
                 <ArrowLeft className="w-4 h-4" /> Back
               </button>
               <span className="text-sm font-semibold truncate">{selectedProject.title}</span>
             </div>

             {/* Content */}
             <div className="flex-1 overflow-auto p-6">
                <div 
                  className="w-full h-48 rounded-xl mb-6 shadow-2xl relative overflow-hidden"
                  style={{ background: selectedProject.image }}
                >
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tech.map(t => (
                    <span key={t} className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold bg-os-accent/20 text-os-accent rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-os-text/80 leading-relaxed mb-8">
                  {selectedProject.description}
                </p>

                <div className="flex gap-4">
                  <a 
                    href={selectedProject.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-4 py-2 bg-os-accent hover:bg-os-accent/90 text-black font-semibold rounded flex items-center gap-2 transition-colors text-sm"
                  >
                    <ExternalLink className="w-4 h-4" /> View Project
                  </a>
                  <button className="px-4 py-2 border border-os-border hover:border-os-text/50 rounded text-os-text flex items-center gap-2 transition-colors text-sm">
                    <Github className="w-4 h-4" /> Source Code
                  </button>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Files;
