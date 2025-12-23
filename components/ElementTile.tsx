import React from 'react';
import { ElementData, ElementCategory } from '../types';
import { ExternalLink, Beaker } from 'lucide-react';

interface ElementTileProps {
  element: ElementData;
  onHover: (el: ElementData) => void;
  isHovered: boolean;
  isDimmed?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  [ElementCategory.ALKALI]: 'bg-cat-alkali text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]',
  [ElementCategory.ALKALINE]: 'bg-cat-alkaline text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]',
  [ElementCategory.TRANSITION]: 'bg-cat-transition text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]',
  [ElementCategory.POST_TRANSITION]: 'bg-cat-post-transition text-black shadow-[0_0_15px_rgba(132,204,22,0.4)]',
  [ElementCategory.METALLOID]: 'bg-cat-metalloid text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]',
  [ElementCategory.NONMETAL]: 'bg-cat-nonmetal text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]',
  [ElementCategory.DIATOMIC]: 'bg-cat-nonmetal text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]',
  [ElementCategory.NOBLE]: 'bg-cat-noble text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]',
  [ElementCategory.LANTHANIDE]: 'bg-cat-lanthanide text-white shadow-[0_0_15px_rgba(217,70,239,0.4)]',
  [ElementCategory.ACTINIDE]: 'bg-cat-actinide text-white shadow-[0_0_15px_rgba(244,63,94,0.4)]',
  [ElementCategory.UNKNOWN]: 'bg-cat-unknown text-white',
};

const BASE_STYLE = "bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500";

const ElementTile: React.FC<ElementTileProps> = ({ element, onHover, isHovered, isDimmed = false }) => {
  const colorClass = isHovered 
    ? CATEGORY_COLORS[element.category] || BASE_STYLE 
    : "bg-slate-800 text-slate-300 border border-slate-700";

  // Position tooltip below for top 2 rows to avoid clipping, otherwise above
  const tooltipPosition = element.ypos <= 2 ? "top-[115%]" : "bottom-[115%]";
  const arrowPosition = element.ypos <= 2 
    ? "bottom-full left-1/2 -translate-x-1/2 border-b-slate-900 border-t-transparent" 
    : "top-full left-1/2 -translate-x-1/2 border-t-slate-900 border-b-transparent";

  return (
    <div
      onMouseEnter={() => !isDimmed && onHover(element)}
      className={`
        relative p-1 sm:p-2 cursor-pointer transition-all duration-300 ease-out transform
        flex flex-col justify-between select-none
        ${isHovered && !isDimmed ? 'scale-125 z-50 rounded-lg' : 'rounded-sm'}
        ${!isHovered && !isDimmed ? 'hover:bg-slate-700' : ''}
        ${isDimmed ? 'opacity-10 grayscale blur-[1px] pointer-events-none scale-95' : 'opacity-100'}
        ${colorClass}
      `}
      style={{
        gridColumn: element.xpos,
        gridRow: element.ypos,
        aspectRatio: '1 / 1'
      }}
    >
      <span className="text-[0.5rem] sm:text-xs font-mono opacity-70">{element.number}</span>
      <span className="text-sm sm:text-lg md:text-xl font-bold self-center">{element.symbol}</span>
      <span className="text-[0.4rem] sm:text-[0.6rem] truncate w-full text-center opacity-80 leading-tight hidden sm:block">
        {element.name}
      </span>

      {/* Tooltip */}
      {isHovered && !isDimmed && (
        <div className={`absolute ${tooltipPosition} left-1/2 -translate-x-1/2 w-48 bg-slate-900/95 backdrop-blur-md text-slate-200 text-xs p-3 rounded-xl shadow-2xl border border-slate-700/50 pointer-events-auto z-[60] flex flex-col gap-3 animate-in fade-in zoom-in-95 duration-200`}>
          
          {/* Tooltip Content */}
          <div>
            <div className="flex items-center gap-1 text-emerald-400 font-semibold mb-1.5 uppercase tracking-wider text-[10px]">
              <Beaker size={10} />
              <span>Uses</span>
            </div>
            <ul className="space-y-1">
              {element.examples.slice(0, 3).map((ex, i) => (
                <li key={i} className="flex items-start gap-1.5 text-slate-300 leading-tight">
                  <span className="mt-1 w-1 h-1 rounded-full bg-emerald-500/50 flex-shrink-0" />
                  {ex}
                </li>
              ))}
            </ul>
          </div>

          <a 
            href={element.wiki} 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-blue-300 rounded-lg transition-colors font-medium text-[10px] uppercase tracking-wide border border-slate-700"
          >
            Wikipedia <ExternalLink size={10} />
          </a>

          {/* Arrow */}
          <div className={`absolute ${arrowPosition} border-8 border-x-transparent`} />
        </div>
      )}
    </div>
  );
};

export default ElementTile;