
import React, { useState } from 'react';
import { BIOLOGY_MODULES } from './constants';
import { Sidebar } from './components/Sidebar';
import { ModuleView } from './components/ModuleView';
import { Dna, HeartPulse, Microscope } from 'lucide-react';

const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState(1);

  const activeModule = BIOLOGY_MODULES.find((m) => m.id === activeModuleId) || BIOLOGY_MODULES[0];

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar
        modules={BIOLOGY_MODULES}
        activeModuleId={activeModuleId}
        onSelectModule={setActiveModuleId}
      />
      <main className="flex-1 bg-slate-50 min-h-screen overflow-y-auto relative">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 p-12 text-slate-100 -z-10 opacity-50 pointer-events-none">
          <Dna size={400} />
        </div>
        <div className="absolute bottom-0 left-0 p-12 text-slate-100 -z-10 opacity-30 pointer-events-none">
          <Microscope size={300} />
        </div>

        <ModuleView module={activeModule} />
        
        <footer className="max-w-5xl mx-auto px-6 pb-12 mt-20 border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <HeartPulse size={20} className="text-emerald-500" />
            <span className="font-bold text-slate-600">BioMastery Hub</span>
          </div>
          <p>© 2024 Foundations of Life Education Program</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-emerald-600 transition-colors">Resources</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Study Guide</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Contact</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
