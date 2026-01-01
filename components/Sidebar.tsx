
import React from 'react';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import { BiologyModule } from '../types';

interface SidebarProps {
  modules: BiologyModule[];
  activeModuleId: number;
  onSelectModule: (id: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ modules, activeModuleId, onSelectModule }) => {
  return (
    <div className="w-full md:w-72 bg-white border-r border-slate-200 h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="bg-emerald-600 p-2 rounded-lg text-white">
          <GraduationCap size={24} />
        </div>
        <h1 className="text-xl font-bold text-slate-800">BioMastery</h1>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Modules</p>
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onSelectModule(module.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeModuleId === module.id
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <BookOpen size={18} className={activeModuleId === module.id ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-500'} />
              <span className="font-medium text-sm text-left">{module.title}</span>
            </div>
            <ChevronRight size={14} className={activeModuleId === module.id ? 'opacity-100' : 'opacity-0'} />
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-500">Selected Path:</p>
          <p className="text-sm font-semibold text-slate-700 truncate">
            {modules.find(m => m.id === activeModuleId)?.title}
          </p>
        </div>
      </div>
    </div>
  );
};
