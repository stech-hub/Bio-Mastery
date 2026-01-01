
import React, { useState } from 'react';
import { Book, LayoutGrid, ArrowRight, PlayCircle } from 'lucide-react';
import { BiologyModule } from '../types';
import { Quiz } from './Quiz';

interface ModuleViewProps {
  module: BiologyModule;
}

export const ModuleView: React.FC<ModuleViewProps> = ({ module }) => {
  const [view, setView] = useState<'content' | 'quiz'>('content');
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);

  const allQuestions = module.sections.flatMap(s => s.questions);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Module {module.id}
          </span>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{module.title}</h2>
        <p className="text-slate-600 text-lg leading-relaxed max-w-3xl">
          {module.description}
        </p>
      </header>

      <div className="flex border-b border-slate-200 mb-8">
        <button
          onClick={() => setView('content')}
          className={`px-8 py-4 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
            view === 'content'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Book size={18} />
          Study Material
        </button>
        <button
          onClick={() => setView('quiz')}
          className={`px-8 py-4 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
            view === 'quiz'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <LayoutGrid size={18} />
          Practice Quiz ({allQuestions.length})
        </button>
      </div>

      {view === 'content' ? (
        <div className="grid md:grid-cols-4 gap-8 animate-in fade-in duration-500">
          <div className="md:col-span-1 space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Sections</p>
            {module.sections.map((section, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSectionIdx(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                  activeSectionIdx === idx
                    ? 'bg-white shadow-md shadow-slate-200/50 text-emerald-700 border-l-4 border-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
          <div className="md:col-span-3 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/20">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">{module.sections[activeSectionIdx].title}</h3>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line mb-8">
                  {module.sections[activeSectionIdx].content}
                </p>
              </div>
              
              <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-emerald-900 mb-1">Knowledge Check</h4>
                    <p className="text-emerald-700 text-sm">Review {module.sections[activeSectionIdx].questions.length} questions for this section.</p>
                  </div>
                  <button
                    onClick={() => setView('quiz')}
                    className="bg-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all"
                  >
                    Take Quiz <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  disabled={activeSectionIdx === 0}
                  onClick={() => setActiveSectionIdx(p => p - 1)}
                  className="p-6 bg-slate-100 rounded-2xl text-left hover:bg-slate-200 transition-colors disabled:opacity-30 group"
                >
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Previous Section</span>
                  <p className="font-bold text-slate-700 group-hover:text-slate-900">
                    {activeSectionIdx > 0 ? module.sections[activeSectionIdx-1].title : 'Start'}
                  </p>
                </button>
                <button 
                  disabled={activeSectionIdx === module.sections.length - 1}
                  onClick={() => setActiveSectionIdx(p => p + 1)}
                  className="p-6 bg-slate-800 rounded-2xl text-right hover:bg-slate-900 transition-colors disabled:opacity-30 group"
                >
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Next Section</span>
                  <p className="font-bold text-white">
                    {activeSectionIdx < module.sections.length - 1 ? module.sections[activeSectionIdx+1].title : 'Finished'}
                  </p>
                </button>
            </div>
          </div>
        </div>
      ) : (
        <Quiz questions={allQuestions} moduleTitle={module.title} />
      )}
    </div>
  );
};
