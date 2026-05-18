
import React from 'react';
import { Home, Grid, HelpCircle, Info } from 'lucide-react';
import { Page } from '../types';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onPageChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'generate', label: 'Generate', icon: Grid },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle },
    { id: 'about', label: 'About', icon: Info },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 bg-white border-t border-outline-variant/30 flex justify-around">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentPage === tab.id;
        
        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => onPageChange(tab.id)}
            className="relative flex flex-col items-center gap-1 p-2 focus:outline-none"
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-secondary-container rounded-xl -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon className={`w-6 h-6 ${isActive ? 'text-on-secondary-container' : 'text-on-surface-variant'}`} />
            <span className={`text-[10px] font-bold ${isActive ? 'text-on-secondary-container' : 'text-on-surface-variant'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
