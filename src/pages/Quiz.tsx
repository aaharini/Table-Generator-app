
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Trophy, Lightbulb, AlertCircle } from 'lucide-react';

interface QuizQuestion {
  n1: number;
  n2: number;
  options: number[];
  answer: number;
}

export const Quiz: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  // Simple question generator
  const generateQuestion = () => {
    const n1 = Math.floor(Math.random() * 10) + 2;
    const n2 = Math.floor(Math.random() * 10) + 2;
    const answer = n1 * n2;
    const options = [answer, answer + 2, answer - 2, answer + 4].sort(() => Math.random() - 0.5);
    setQuestion({ n1, n2, options, answer });
    setSelectedOption(null);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSelect = (option: number) => {
    if (selectedOption !== null || isAnimating) return;
    setSelectedOption(option);
    
    if (option === question?.answer) {
      setScore(s => s + 50);
    }

    // Wait and advance
    setIsAnimating(true);
    setTimeout(() => {
      if (questionIndex === 10) {
        setLevel(l => l + 1);
        setQuestionIndex(1);
      } else {
        setQuestionIndex(i => i + 1);
      }
      generateQuestion();
      setIsAnimating(false);
    }, 1500);
  };

  if (!question) return null;

  const progress = ((questionIndex - 1) / 10) * 100;

  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-8 max-w-2xl mx-auto">
      <header className="text-center flex flex-col gap-1">
        <h2 className="text-xl font-bold text-primary">Multiplication Challenge</h2>
        <p className="text-on-surface-variant text-sm font-medium">You're doing great! Keep the momentum going.</p>
      </header>

      {/* Progress Card */}
      <section className="glass-card p-6 flex flex-col gap-3 relative overflow-hidden">
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-secondary" />
            <span className="font-bold text-on-surface">Score: {score}</span>
          </div>
          <span className="px-3 py-1 bg-secondary-container/20 text-secondary text-xs font-black rounded-full uppercase tracking-wider">Level {level}</span>
        </div>
        
        <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
          <motion.div 
            className="h-full primary-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] font-black text-secondary uppercase tracking-widest">
          <span>Question {questionIndex} of 10</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
      </section>

      {/* Question Main Card */}
      <section className="glass-card flex flex-col items-center justify-center p-12 py-16 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 primary-gradient opacity-20" />
        
        <div className="mb-8 w-16 h-16 rounded-full bg-secondary-container/10 flex items-center justify-center shadow-inner">
          <motion.div
            animate={{ rotate: isAnimating ? 360 : 0 }}
            transition={{ duration: 1 }}
          >
             <Lightbulb className="w-8 h-8 text-secondary" />
          </motion.div>
        </div>

        <span className="text-xs font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4">What is</span>
        <div className="flex items-center gap-6 text-5xl font-extrabold text-on-surface tracking-tighter">
          <span>{question.n1}</span>
          <span className="text-primary text-4xl">×</span>
          <span>{question.n2}?</span>
        </div>
      </section>

      {/* Options List */}
      <section className="flex flex-col gap-3">
        {question.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrect = option === question.answer;
          const showResult = selectedOption !== null;

          let style = "bg-surface-container/30 border-transparent text-on-surface";
          if (showResult) {
            if (isCorrect) style = "bg-primary text-white border-primary-container shadow-active ring-2 ring-primary/20";
            else if (isSelected && !isCorrect) style = "bg-red-500 text-white border-red-400";
            else style = "opacity-40 bg-surface-container/20 text-on-surface grayscale";
          } else {
            style = "bg-surface-container/30 border-outline-variant/30 hover:bg-surface-container/50 active:scale-[0.98]";
          }

          return (
            <motion.button
              key={idx}
              onClick={() => handleSelect(option)}
              disabled={showResult}
              className={`w-full p-4 px-6 rounded-2xl border flex items-center justify-between transition-all duration-300 font-bold text-lg ${style}`}
              whileTap={{ scale: 0.98 }}
            >
              <span>{option}</span>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                showResult ? 'border-white/50' : 'border-on-surface-variant/30'
              }`}>
                {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 text-white" />}
                {showResult && isSelected && !isCorrect && <AlertCircle className="w-4 h-4 text-white" />}
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Mentor Tip Box */}
      <AnimatePresence>
        {selectedOption === null && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-6 rounded-2xl bg-tertiary-container/10 border-l-4 border-tertiary/20 flex gap-4 items-start"
          >
            <div className="mt-1 flex-shrink-0">
               <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                 <Lightbulb className="w-5 h-5 text-tertiary" />
               </div>
            </div>
            <div>
              <h4 className="text-sm font-black text-tertiary uppercase tracking-wider mb-1">Mentor Tip</h4>
              <p className="text-sm text-on-device-variant leading-relaxed text-on-surface-variant font-medium">
                Try breaking it down: {question.n1} × 5 = {question.n1 * 5}, then just add {question.n1} more! You've got this!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
