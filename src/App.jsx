import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Modules from './components/Modules';
import Safety from './components/Safety';
import HowItWorks from './components/HowItWorks';
import Contact from './components/Contact';
import DemoPopup from './components/DemoPopup';

function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  return (
    <div className="min-h-screen bg-bg-main text-text-main selection:bg-kiddo-purple/30">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar onGetStarted={openPopup} />
      <main>
        <Hero onGetStarted={openPopup} />
        <Modules />
        <Safety />
        <HowItWorks />
        <Contact />
      </main>

      <DemoPopup isOpen={isPopupOpen} onClose={closePopup} />
      
      {/* Floating Sparkles Decor */}
      <div className="fixed top-20 right-10 w-4 h-4 bg-primary rounded-full animate-pulse blur-sm -z-10 opacity-5" />
      <div className="fixed bottom-40 left-20 w-6 h-6 bg-accent rounded-full animate-bounce-slow blur-md -z-10 opacity-10" />
      <div className="fixed top-1/2 left-10 w-3 h-3 bg-secondary rounded-full animate-float blur-sm -z-10 opacity-5" />

      {/* Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ y: -5, scale: 1.1, boxShadow: "0 10px 20px rgba(99, 102, 241, 0.2)" }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[90] p-4 rounded-xl bg-white/80 backdrop-blur-md border border-black/5 text-primary shadow-xl transition-all hover:bg-primary hover:text-white cursor-pointer"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
