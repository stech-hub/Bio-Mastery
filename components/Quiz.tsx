
import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Info, RefreshCw, Sparkles, Trophy } from 'lucide-react';
import { Question, QuizState } from '../types';
import { explainBiologicalConcept } from '../services/geminiService';

interface QuizProps {
  questions: Question[];
  moduleTitle: string;
}

export const Quiz: React.FC<QuizProps> = ({ questions, moduleTitle }) => {
  const [state, setState] = useState<QuizState>({
    answers: {},
    isSubmitted: false,
    score: 0
  });
  const [explanation, setExplanation] = useState<{ id: number; text: string } | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    if (state.isSubmitted) return;
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answerIndex }
    }));
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach(q => {
      if (state.answers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    setState(prev => ({ ...prev, isSubmitted: true, score }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setState({ answers: {}, isSubmitted: false, score: 0 });
    setExplanation(null);
  };

  const getExplanation = async (question: Question) => {
    setIsExplaining(true);
    const text = await explainBiologicalConcept(question.text, question.options[question.correctAnswer]);
    setExplanation({ id: question.id, text });
    setIsExplaining(false);
  };

  const progress = (Object.keys(state.answers).length / questions.length) * 100;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-4 border-b border-slate-200 flex items-center justify-between rounded-t-2xl">
        <div className="flex-1 max-w-md">
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="flex gap-4">
          {!state.isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(state.answers).length < questions.length}
              className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
            >
              Finish Attempt
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-slate-600 px-6 py-2 rounded-xl font-semibold hover:bg-slate-100 transition-colors"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          )}
        </div>
      </div>

      {state.isSubmitted && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex items-center gap-8 animate-in zoom-in duration-300">
          <div className="bg-emerald-100 p-4 rounded-full text-emerald-600">
            <Trophy size={48} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Quiz Completed!</h3>
            <p className="text-slate-600 text-lg">
              You scored <span className="font-bold text-emerald-600">{state.score}</span> out of {questions.length} (
              {Math.round((state.score / questions.length) * 100)}%)
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6">
        {questions.map((q, idx) => (
          <div 
            key={q.id} 
            className={`p-6 rounded-2xl border transition-all ${
              state.isSubmitted 
                ? state.answers[q.id] === q.correctAnswer 
                  ? 'bg-emerald-50/50 border-emerald-200' 
                  : 'bg-rose-50/50 border-rose-200'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h4 className="text-lg font-semibold text-slate-800">
                <span className="text-slate-400 mr-2">{idx + 1}.</span>
                {q.text}
              </h4>
              {state.isSubmitted && (
                state.answers[q.id] === q.correctAnswer 
                  ? <CheckCircle2 className="text-emerald-500 shrink-0" />
                  : <XCircle className="text-rose-500 shrink-0" />
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((option, oIdx) => {
                const isSelected = state.answers[q.id] === oIdx;
                const isCorrect = q.correctAnswer === oIdx;
                let bgColor = "hover:bg-slate-50 border-slate-200";
                let textColor = "text-slate-700";
                
                if (state.isSubmitted) {
                  if (isCorrect) {
                    bgColor = "bg-emerald-500 border-emerald-500 text-white";
                  } else if (isSelected) {
                    bgColor = "bg-rose-500 border-rose-500 text-white";
                  }
                } else if (isSelected) {
                  bgColor = "bg-emerald-600 border-emerald-600 text-white";
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleAnswerSelect(q.id, oIdx)}
                    disabled={state.isSubmitted}
                    className={`flex items-center p-4 rounded-xl border text-left transition-all ${bgColor} ${textColor}`}
                  >
                    <span className="font-bold mr-3 opacity-60">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            {state.isSubmitted && (
              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => getExplanation(q)}
                    disabled={isExplaining}
                    className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                  >
                    <Sparkles size={16} />
                    {isExplaining ? 'Asking BioAI...' : 'Explain with AI'}
                  </button>
                  {state.answers[q.id] !== q.correctAnswer && (
                    <p className="text-sm text-slate-500">
                      Correct Answer: <span className="font-bold text-emerald-600">{q.options[q.correctAnswer]}</span>
                    </p>
                  )}
                </div>
                
                {explanation?.id === q.id && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 animate-in slide-in-from-top-2 duration-300">
                    <div className="flex items-start gap-3">
                      <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600 shrink-0">
                        <Info size={16} />
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed italic">
                        {explanation.text}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {!state.isSubmitted && (
         <div className="flex justify-center pb-12">
            <button
              onClick={handleSubmit}
              disabled={Object.keys(state.answers).length < questions.length}
              className="bg-emerald-600 text-white px-12 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0"
            >
              Submit All Answers
            </button>
         </div>
      )}
    </div>
  );
};
