
import React from 'react';
import { Calculator } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-background border-b border-outline-variant/30">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center">
          <Calculator className="w-8 h-8 text-primary opacity-20 absolute" />
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <Calculator className="w-6 h-6 text-primary" />
            <span className="absolute -bottom-1 -right-1 bg-secondary text-white text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow-soft ring-2 ring-white">g</span>
          </div>
        </div>
        <h1 className="text-2xl font-extrabold text-primary tracking-tight">TableGenie</h1>
      </div>
    </header>
  );
};
