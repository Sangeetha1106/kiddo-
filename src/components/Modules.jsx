import React from 'react';
import { motion } from 'framer-motion';
import { Brain, BookOpen, Star, Sparkles, Globe, Calculator } from 'lucide-react';

const modules = [
  {
    title: "Learning Intelligence",
    desc: "Advanced AI models that adapt to individual learning patterns and pace.",
    icon: <Brain size={42} />,
    color: "text-primary"
  },
  {
    title: "Immersive Content",
    desc: "Interactive 3D environments and cinematic storytelling for deep engagement.",
    icon: <BookOpen size={42} />,
    color: "text-accent"
  },
  {
    title: "Skill Mastery",
    desc: "Gamified progress tracking with verifiable skill badges and rewards.",
    icon: <Star size={42} />,
    color: "text-secondary"
  },
  {
    title: "Global Standards",
    desc: "Curriculum alignment with international educational benchmarks.",
    icon: <Globe size={42} />,
    color: "text-primary"
  },
  {
    title: "Advanced Analytics",
    desc: "Comprehensive performance metrics and predictive learning insights.",
    icon: <Calculator size={42} />,
    color: "text-accent"
  },
  {
    title: "Instant Support",
    desc: "24/7 AI-powered assistance for clarifying complex concepts instantly.",
    icon: <Sparkles size={42} />,
    color: "text-highlight"
  }
];

const Modules = () => {
  return (
    <section id="modules" className="relative w-full py-32 bg-transparent overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-l from-primary/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 blur-[120px] pointer-events-none" />
      
      <div className="section-padding relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6"
          >
            Core Capabilities
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            The Next Gen <br />
            <span className="gradient-text">Learning Engine</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-text-muted leading-relaxed font-medium"
          >
            Empowering students with advanced AI tools and immersive experiences 
            designed for the future of education.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {modules.map((module, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer h-full"
            >
              <div className="glass-card p-10 md:p-12 h-full flex flex-col items-start text-left relative">
                {/* Icon with subtle background */}
                <div className={`${module.color} mb-8 p-4 rounded-2xl bg-white shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-md`}>
                  {module.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-slate-800 transition-colors duration-300 group-hover:text-primary">
                  {module.title}
                </h3>
                
                <p className="text-base text-text-muted leading-relaxed font-medium">
                  {module.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Modules;




