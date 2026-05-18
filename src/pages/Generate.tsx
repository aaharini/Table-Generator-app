
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trash2, Download, ChevronDown, CheckCircle2 } from 'lucide-react';

export const Generate: React.FC = () => {
  const [number, setNumber] = useState<string>('');
  const [limit, setLimit] = useState<number>(20);
  const [table, setTable] = useState<number[] | null>(null);
  const [isStudyMode, setIsStudyMode] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleGenerate = () => {
    const n = parseInt(number);
    if (!isNaN(n)) {
      setTable(Array.from({ length: limit }, (_, i) => i + 1));
      setIsExpanded(false);
    }
  };

  const handleClear = () => {
    setNumber('');
    setTable(null);
    setIsExpanded(false);
  };

  const visibleRows = isExpanded ? (table || []) : (table || []).slice(0, 5);

  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-8 max-w-2xl mx-auto">
      <header>
        <h2 className="text-xl font-bold text-on-surface">Generate Table</h2>
        <p className="text-on-surface-variant">Master multiplication with your patient mentor.</p>
      </header>

      {/* Input Form */}
      <section className="glass-card p-6 flex flex-col gap-6">
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold text-on-surface">Enter Number</label>
            <input 
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="e.g. 7"
              className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface-container/30 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-on-surface">Generate till</label>
            <div className="relative">
              <select 
                value={limit}
                onChange={(e) => setLimit(parseInt(e.target.value))}
                className="appearance-none w-28 px-4 py-3 rounded-lg border border-outline-variant bg-surface-container/30 focus:outline-none focus:ring-2 focus:ring-primary/50 pr-10"
              >
                {[10, 20, 30, 40, 50].map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          className="primary-gradient w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-soft hover:shadow-active transition-shadow"
        >
          <Sparkles className="w-5 h-5" />
          Generate Table
        </button>
      </section>

      <AnimatePresence>
        {table && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col gap-4"
          >
            {/* Table Container */}
            <div className="glass-card overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 bg-surface-container-high border-b border-outline-variant/30">
                <span className="font-bold text-primary">Table of {number}</span>
                <button 
                  onClick={() => setIsStudyMode(!isStudyMode)}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ring-1 transition-colors ${
                    isStudyMode ? 'bg-secondary-container/20 ring-secondary text-secondary' : 'bg-surface ring-outline-variant text-on-surface-variant'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  Study Mode
                </button>
              </div>

              <div className="divide-y divide-outline-variant/30">
                {visibleRows.map((i) => (
                  <div key={i} className="flex items-center justify-between px-8 py-4 bg-white hover:bg-surface-container/10">
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-extrabold text-on-surface">{number}</span>
                      <span className="text-on-surface-variant">×</span>
                      <span className="text-xl font-extrabold text-on-surface">{i}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-on-surface-variant">=</span>
                      <span className="text-xl font-extrabold text-primary">{parseInt(number) * i}</span>
                    </div>
                  </div>
                ))}
              </div>

              {table.length > 5 && (
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold text-primary border-t border-outline-variant/30 hover:bg-primary/5 transition-colors"
                >
                  {isExpanded ? 'Show less' : 'Show more rows'}
                  <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-center">
              <button 
                onClick={handleClear}
                className="flex items-center justify-center gap-2 py-3 px-12 rounded-xl border border-outline-variant bg-white text-on-surface-variant font-bold hover:bg-surface-container/20 w-fit"
              >
                <Trash2 className="w-5 h-5 text-on-surface-variant/70" />
                Clear Table
              </button>
            </div>

            {/* Pro Tip Card */}
            <div className="relative glass-card bg-linear-to-r from-surface-container-high to-white p-6 overflow-hidden">
               <div className="relative z-10 flex flex-col gap-1 max-w-[70%]">
                 <span className="text-xs font-black text-secondary uppercase tracking-widest">Pro Tip</span>
                 <p className="text-sm font-medium text-on-surface-variant">Practice daily to build mental math speed!</p>
               </div>
               {/* Minimalist 3D Illustration Mock (using shapes) */}
               <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-br from-secondary/5 to-primary/10 flex items-center justify-center opacity-70">
                 <div className="w-16 h-16 rounded-xl border-4 border-white/80 rotate-12 shadow-inner" />
                 <div className="absolute top-4 right-4 text-2xl font-black text-white/50">+</div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
