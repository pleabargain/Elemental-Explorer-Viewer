import React, { useState, useEffect } from 'react';
import { ElementData } from '../types';
import { getElementInsight } from '../services/geminiService';
import { Sparkles, Atom, BookOpen, ExternalLink, Beaker } from 'lucide-react';

interface InfoPanelProps {
  element: ElementData | null;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ element }) => {
  const [aiFact, setAiFact] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Reset AI fact when element changes
  useEffect(() => {
    setAiFact(null);
    setLoading(false);
  }, [element]);

  const handleAiRequest = async () => {
    if (!element) return;
    setLoading(true);
    const fact = await getElementInsight(element);
    setAiFact(fact);
    setLoading(false);
  };

  if (!element) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 p-8 border-l border-slate-800 bg-dark-bg">
        <Atom size={64} className="mb-4 opacity-20 animate-pulse" />
        <p className="text-lg font-light">Hover over an element to reveal its secrets.</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-slate-900 border-l border-slate-800 p-6 flex flex-col text-slate-100 overflow-y-auto transition-colors duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          {element.symbol}
        </span>
        <span className="text-2xl font-mono text-slate-500">#{element.number}</span>
      </div>
      
      <h2 className="text-3xl font-bold mb-1">{element.name}</h2>
      <p className="text-slate-400 italic mb-6">{element.category.replace(/-/g, ' ')}</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-slate-800 p-3 rounded-lg">
          <p className="text-xs text-slate-400 uppercase tracking-wider">Atomic Mass</p>
          <p className="text-xl font-mono">{element.mass}</p>
        </div>
        <div className="bg-slate-800 p-3 rounded-lg">
          <p className="text-xs text-slate-400 uppercase tracking-wider">State</p>
          <p className="text-xl">
             {["Hg", "Br"].includes(element.symbol) ? "Liquid" : ["H", "He", "N", "O", "F", "Ne", "Cl", "Ar", "Kr", "Xe", "Rn"].includes(element.symbol) ? "Gas" : "Solid"}
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-8">
        <h3 className="flex items-center text-lg font-semibold mb-3 text-blue-300">
          <BookOpen size={18} className="mr-2" />
          Summary
        </h3>
        <p className="text-slate-300 leading-relaxed text-sm">
          {element.summary}
        </p>
      </div>

      {/* Examples of Use */}
      <div className="mb-8">
        <h3 className="flex items-center text-lg font-semibold mb-3 text-emerald-300">
          <Beaker size={18} className="mr-2" />
          Common Uses
        </h3>
        <ul className="space-y-2">
          {element.examples.map((ex, idx) => (
            <li key={idx} className="flex items-center bg-slate-800/50 p-2 rounded border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></span>
              {ex}
            </li>
          ))}
        </ul>
      </div>

      {/* AI Section */}
      <div className="mt-auto pt-6 border-t border-slate-800">
        <button 
          onClick={handleAiRequest}
          disabled={loading}
          className="w-full group relative overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white p-4 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-indigo-900/20 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <span className="animate-spin text-xl">✨</span>
            ) : (
              <Sparkles size={18} className="text-yellow-200" />
            )}
            {loading ? "Consulting the cosmos..." : "Reveal AI Secret"}
          </div>
        </button>

        {aiFact && (
          <div className="mt-4 p-4 bg-indigo-950/50 border border-indigo-500/30 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="text-indigo-200 text-sm leading-relaxed italic">
              "{aiFact}"
            </p>
          </div>
        )}
      </div>

      {/* Wiki Link */}
      <a 
        href={element.wiki} 
        target="_blank" 
        rel="noreferrer"
        className="mt-6 flex items-center justify-center text-sm text-slate-500 hover:text-slate-300 transition-colors"
      >
        Read more on Wikipedia <ExternalLink size={14} className="ml-1" />
      </a>
    </div>
  );
};

export default InfoPanel;
