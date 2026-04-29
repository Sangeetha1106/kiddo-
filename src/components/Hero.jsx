import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, Play } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 100]);
  const mascotY = useTransform(scrollY, [0, 800], [0, 80]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <section id="home" className="relative w-full overflow-hidden bg-transparent">
      {/* Dynamic Background Elements */}
      <motion.div 
        style={{ y: y1 }} 
        className="floating-shape top-[10%] left-[5%] w-[400px] h-[400px] bg-primary/10"
      />
      <motion.div 
        style={{ y: y2 }} 
        className="floating-shape bottom-[10%] right-[10%] w-[350px] h-[350px] bg-accent/10"
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute top-[30%] right-[15%] w-24 h-24 bg-secondary/5 rounded-full blur-3xl animate-pulse" />

      <div className="section-padding">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 glass-panel px-6 py-2.5 rounded-full text-primary text-[10px] font-bold tracking-widest uppercase mb-10 shadow-sm border-white/50"
            >
              <Sparkles size={14} className="text-accent animate-pulse" />
              <span>Modern AI Education</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8"
            >
              Empowering <br />
              <span className="gradient-text">Young Minds</span> <br />
              with Smart AI
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-text-muted mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              The premium learning companion for kids. Personalised, safe, and incredibly engaging AI-powered education designed for the future.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
            >
              <button onClick={onGetStarted} className="btn-primary py-4 px-10 text-lg group">
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="btn-secondary py-4 px-10 text-lg flex items-center gap-3 group">
                <Play size={18} className="fill-primary group-hover:scale-125 transition-transform duration-300" />
                Watch Demo
              </button>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="mt-20 flex items-center justify-center lg:justify-start gap-10 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700"
            >
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-slate-400">Trusted Partners</span>
              <div className="flex gap-10">
                <div className="w-8 h-8 bg-slate-200 rounded-full animate-pulse" />
                <div className="w-8 h-8 bg-slate-200 rounded-full animate-pulse [animation-delay:0.2s]" />
                <div className="w-8 h-8 bg-slate-200 rounded-full animate-pulse [animation-delay:0.4s]" />
              </div>
            </motion.div>
          </motion.div>

          {/* Mascot / Visual */}
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div style={{ y: mascotY }} className="relative z-10 w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/15 rounded-full blur-[80px] animate-pulse" />
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-[50px] animate-float" />
              
              <img 
                src="/hero-ai.png" 
                alt="AI-Powered Learning" 
                className="w-full h-auto relative z-10 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.12)] hover:scale-[1.02] transition-transform duration-700"
              />
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 glass-panel p-4 rounded-2xl shadow-xl z-20 border-white/60"
              >
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <Star className="text-secondary" size={20} />
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 glass-panel p-4 rounded-2xl shadow-xl z-20 border-white/60"
              >
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Brain className="text-primary" size={20} />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* Section Separator Wave */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white opacity-40"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};

// Import missing icons
import { Brain, Star } from 'lucide-react';

export default Hero;

