
import React from 'react';
import { motion } from 'motion/react';
import { Book, Zap, Target } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col gap-10 pb-24 px-6 pt-8">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center gap-6">
        <motion.h2 
          className="text-4xl font-extrabold text-on-surface leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Learn Multiplication Tables Easily
        </motion.h2>
        <p className="text-on-surface-variant text-lg max-w-md">
          Generate number tables instantly and improve your math skills with our patient mentor tool.
        </p>
        <motion.button
          onClick={onStart}
          className="primary-gradient w-full py-4 rounded-xl text-lg font-bold shadow-active"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Generate Table
        </motion.button>
      </section>

      {/* Hero Image / Illustration */}
      <div className="relative flex justify-center">
        <div className="absolute inset-0 bg-secondary/5 rounded-full scale-110 blur-3xl -z-10" />
        <div className="w-64 h-64 rounded-full border-4 border-dashed border-outline-variant/50 p-4 flex items-center justify-center">
          <motion.div 
             className="w-full h-full rounded-full bg-linear-to-b from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden shadow-soft"
             animate={{ rotate: [0, 5, -5, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Minimalist Math Elements Placeholder */}
            <div className="relative text-7xl font-black text-secondary/20">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/60">60</span>
              <div className="absolute top-4 left-4 text-3xl opacity-40">3</div>
              <div className="absolute bottom-4 right-4 text-3xl opacity-40">9</div>
              <div className="absolute top-4 right-4 text-3xl opacity-40">÷</div>
              <div className="absolute bottom-4 left-4 text-3xl opacity-40">×</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Bento */}
      <section className="grid gap-4">
        <FeatureCard 
          icon={<Book className="w-5 h-5 text-secondary" />}
          iconBg="bg-secondary-container/30"
          title="Easy Learning"
          description="Simplified layouts designed to reduce math anxiety and focus on cognition."
          label="📚"
        />
        <FeatureCard 
          icon={<Zap className="w-5 h-5 text-primary" />}
          iconBg="bg-primary-container/20"
          title="Fast Results"
          description="Instant table generation tailored to your specific number range needs."
          label="⚡"
        />
        <FeatureCard 
          icon={<Target className="w-5 h-5 text-tertiary" />}
          iconBg="bg-tertiary-container/10"
          title="Beginner Friendly"
          description="Step-by-step guidance perfect for students starting their math journey."
          label="🎯"
        />
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  description: string;
  label: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, iconBg, title, description, label }) => (
  <motion.div 
    className="glass-card p-6 flex items-start gap-4"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <div className={`mt-1 h-10 w-10 flex items-center justify-center rounded-lg ${iconBg}`}>
      {icon}
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm">{label}</span>
        <h3 className="font-bold text-on-surface">{title}</h3>
      </div>
      <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>
    </div>
  </motion.div>
);
