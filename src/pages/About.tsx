
import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star, ShieldCheck, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 pb-32 px-6 pt-8 max-w-2xl mx-auto">
      <header>
        <h2 className="text-xl font-bold text-on-surface mb-2 border-b-4 border-primary w-fit pb-1">About TableGenie</h2>
      </header>

      {/* Hero Image / Card */}
      <section className="relative overflow-hidden rounded-3xl h-64 shadow-xl">
        <div className="absolute inset-0 primary-gradient opacity-90" />
        {/* Placeholder for 3D graphic */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-48 h-48">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full border-8 border-white/20 blur-sm" />
              <div className="absolute bottom-4 left-4 w-24 h-24 rounded-2xl bg-white/10 rotate-45 backdrop-blur-md" />
              <div className="absolute inset-0 flex items-center justify-center text-8xl font-black text-white/40 select-none">
                ?
              </div>
            </div>
        </div>
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <p className="text-sm font-black uppercase tracking-[.3em] opacity-80 mb-2">Platform Vision</p>
          <h3 className="text-2xl font-extrabold leading-tight">Empowering learners through structured numerical exploration.</h3>
        </div>
      </section>

      {/* Bio / Description */}
      <section className="glass-card p-8">
        <p className="text-on-surface-variant leading-relaxed font-medium">
          The Interactive Number Tables Generator Website is designed to help students quickly generate multiplication tables and improve mathematical understanding through a simple and interactive interface.
        </p>
      </section>

      {/* Value Props */}
      <section className="flex flex-col gap-4">
        <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest pl-1">Why Choose TableGenie</span>
        
        <div className="flex flex-col gap-3">
          <ValueItem icon={<Star className="w-5 h-5" />} text="Easy to use" />
          <ValueItem icon={<ShieldCheck className="w-5 h-5" />} text="Helps students learn" />
          <ValueItem icon={<Zap className="w-5 h-5" />} text="Instant results" />
        </div>
      </section>

      {/* Quote / Footer Note */}
      <section className="primary-gradient p-10 rounded-3xl relative overflow-hidden shadow-active">
         <div className="absolute top-0 right-0 p-8 opacity-10">
           <Zap className="w-32 h-32" />
         </div>
         <div className="flex flex-col gap-6 relative z-10">
           <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
             <Star className="w-6 h-6 text-white" />
           </div>
           <p className="text-lg italic font-medium text-on-primary-fixed-variant leading-relaxed text-white">
             "Empowering learners through structured numerical exploration, one table at a time."
           </p>
         </div>
      </section>

    </div>
  );
};

const ValueItem: React.FC<{icon: React.ReactNode, text: string}> = ({ icon, text }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant/30 bg-white shadow-soft transition-transform active:scale-95">
    <div className="flex-shrink-0 w-10 h-10 rounded-xl primary-gradient flex items-center justify-center shadow-soft">
      {icon}
    </div>
    <span className="font-bold text-on-surface-variant">{text}</span>
  </div>
);
