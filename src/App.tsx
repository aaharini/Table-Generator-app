import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from './types';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Generate } from './pages/Generate';
import { Quiz } from './pages/Quiz';
import { About } from './pages/About';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-xl mx-auto shadow-2xl relative overflow-x-hidden border-x border-outline-variant/10">
      <Navbar />
      
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full"
          >
            {currentPage === 'home' && <Home onStart={() => setCurrentPage('generate')} />}
            {currentPage === 'generate' && <Generate />}
            {currentPage === 'quiz' && <Quiz />}
            {currentPage === 'about' && <About />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none -z-20 opacity-30">
        <div className="absolute top-[10%] -left-[10%] w-64 h-64 rounded-full primary-gradient blur-[120px]" />
        <div className="absolute bottom-[20%] -right-[10%] w-80 h-80 rounded-full bg-linear-to-tr from-purple-200 to-blue-200 blur-[100px]" />
      </div>
    </div>
  );
}

