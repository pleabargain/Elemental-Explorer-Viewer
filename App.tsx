import React, { useState } from 'react';
import { ELEMENTS } from './constants';
import ElementTile from './components/ElementTile';
import InfoPanel from './components/InfoPanel';
import { ElementData, ElementCategory } from './types';
import { LayoutGrid, Filter, ExternalLink, Info } from 'lucide-react';

const App: React.FC = () => {
  const [hoveredElement, setHoveredElement] = useState<ElementData | null>(ELEMENTS[0]);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const FILTERS = [
    { label: 'All', value: 'all', desc: 'Explore all 118 elements of the periodic table.', wiki: 'https://en.wikipedia.org/wiki/Periodic_table' },
    { label: 'Alkali Metals', value: ElementCategory.ALKALI, desc: 'Shiny, soft, highly reactive metals at standard temperature and pressure.', wiki: 'https://en.wikipedia.org/wiki/Alkali_metal' },
    { label: 'Alkaline Earth', value: ElementCategory.ALKALINE, desc: 'Silver-colored, soft, low-density metals reacting readily with halogens.', wiki: 'https://en.wikipedia.org/wiki/Alkaline_earth_metal' },
    { label: 'Transition', value: ElementCategory.TRANSITION, desc: 'Metals with partially filled d-orbitals, forming colored compounds.', wiki: 'https://en.wikipedia.org/wiki/Transition_metal' },
    { label: 'Post-Transition', value: ElementCategory.POST_TRANSITION, desc: 'Soft (or brittle), have poor mechanical strength, and melting points lower than transition metals.', wiki: 'https://en.wikipedia.org/wiki/Post-transition_metal' },
    { label: 'Metalloids', value: ElementCategory.METALLOID, desc: 'Properties intermediate between those of metals and nonmetals.', wiki: 'https://en.wikipedia.org/wiki/Metalloid' },
    { label: 'Nonmetals', value: 'nonmetals', desc: 'Elements that lack the preponderance of metallic properties; effective insulators.', wiki: 'https://en.wikipedia.org/wiki/Nonmetal' },
    { label: 'Halogens', value: 'halogens', desc: 'Reactive nonmetals that form acidic compounds with hydrogen.', wiki: 'https://en.wikipedia.org/wiki/Halogen' },
    { label: 'Noble Gases', value: ElementCategory.NOBLE, desc: 'Odorless, colorless, monatomic gases with very low chemical reactivity.', wiki: 'https://en.wikipedia.org/wiki/Noble_gas' },
    { label: 'Lanthanides', value: ElementCategory.LANTHANIDE, desc: 'The 15 metallic chemical elements with atomic numbers 57–71.', wiki: 'https://en.wikipedia.org/wiki/Lanthanide' },
    { label: 'Actinides', value: ElementCategory.ACTINIDE, desc: 'The 15 metallic chemical elements with atomic numbers 89–103, all radioactive.', wiki: 'https://en.wikipedia.org/wiki/Actinide' },
  ];

  const matchesFilter = (element: ElementData, filter: string) => {
    if (filter === 'all') return true;
    if (filter === 'halogens') return element.xpos === 17;
    if (filter === 'nonmetals') {
      // Group non-metals but exclude noble gases (Group 18) and halogens (Group 17)
      return (element.category === ElementCategory.NONMETAL || element.category === ElementCategory.DIATOMIC) 
             && element.xpos !== 17 && element.xpos !== 18;
    }
    return element.category === filter;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-dark-bg text-slate-100 font-sans">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Header */}
        <header className="p-4 sm:p-6 border-b border-slate-800 flex flex-col gap-4 bg-dark-bg/95 backdrop-blur z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-tr from-blue-500 to-emerald-500 rounded-lg shadow-lg shadow-emerald-900/20">
                <LayoutGrid size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                  Elemental Explorer
                </h1>
                <p className="text-xs text-slate-500 font-mono">Interactive Periodic Table</p>
              </div>
            </div>
            
            {/* Desktop Filter Label */}
            <div className="hidden lg:flex items-center gap-2 text-slate-500 text-sm font-medium">
              <Filter size={16} />
              <span>Filter Elements</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex gap-2 overflow-x-auto pb-4 sm:pb-2 scrollbar-hide no-scrollbar mask-linear-fade lg:flex-wrap lg:overflow-visible">
             {FILTERS.map((filter) => (
               <button
                 key={filter.value}
                 onClick={() => setActiveFilter(filter.value)}
                 className={`
                   group relative whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border
                   ${activeFilter === filter.value 
                     ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.5)]' 
                     : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200'}
                 `}
               >
                 {filter.label}

                 {/* Hover Tooltip */}
                 <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 p-3 bg-slate-900 rounded-xl border border-slate-700 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-left pointer-events-none group-hover:pointer-events-auto origin-top transform scale-95 group-hover:scale-100">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-slate-900"></div>
                    <div className="flex items-start gap-2 mb-2">
                       <Info size={14} className="text-blue-400 mt-0.5 shrink-0" />
                       <p className="text-xs text-slate-300 leading-relaxed">{filter.desc}</p>
                    </div>
                    <a 
                      href={filter.wiki}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-full text-center py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors border border-slate-700/50"
                    >
                      Wikipedia <ExternalLink size={10} className="inline ml-1 mb-0.5" />
                    </a>
                 </div>
               </button>
             ))}
          </div>
        </header>

        {/* Scrollable Grid Container */}
        <main className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-dark-bg relative">
          <div 
            className="grid gap-1 sm:gap-2 max-w-7xl mx-auto w-full transition-all duration-500"
            style={{
              gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
              gridTemplateRows: 'repeat(10, minmax(0, 1fr))',
            }}
          >
            {ELEMENTS.map((el) => {
              const isMatch = matchesFilter(el, activeFilter);
              return (
                <ElementTile
                  key={el.number}
                  element={el}
                  onHover={setHoveredElement}
                  isHovered={hoveredElement?.number === el.number}
                  isDimmed={!isMatch}
                />
              );
            })}
            
            {/* Placeholder for Lanthanide/Actinide Labels */}
            <div className={`col-start-3 row-start-6 flex items-center justify-center text-slate-600 text-xs font-mono border border-slate-800/50 rounded p-1 transition-opacity duration-300 ${activeFilter !== 'all' ? 'opacity-20' : 'opacity-100'}`} style={{gridRow: 6}}>
              57-71
            </div>
             <div className={`col-start-3 row-start-7 flex items-center justify-center text-slate-600 text-xs font-mono border border-slate-800/50 rounded p-1 transition-opacity duration-300 ${activeFilter !== 'all' ? 'opacity-20' : 'opacity-100'}`} style={{gridRow: 7}}>
              89-103
            </div>

            {/* Empty space filler for visual balance */}
            <div className="col-span-10 row-span-3 col-start-3 row-start-1 pointer-events-none hidden lg:flex items-center justify-center p-12">
               <div className={`text-center transition-all duration-500 ${activeFilter !== 'all' ? 'opacity-5 blur-sm' : 'opacity-20 blur-0'}`}>
                  <h3 className="text-9xl font-bold text-slate-700 tracking-tighter">Pt</h3>
                  <p className="text-2xl mt-4 font-light">PERIODIC TABLE</p>
               </div>
            </div>

          </div>
        </main>
      </div>

      {/* Sticky Info Panel (Right Side) */}
      <aside className="w-80 md:w-96 flex-shrink-0 z-30 shadow-2xl shadow-black border-l border-slate-800">
        <InfoPanel element={hoveredElement} />
      </aside>

    </div>
  );
};

export default App;