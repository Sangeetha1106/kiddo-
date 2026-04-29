import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "System Integration",
    desc: "Seamlessly integrate our AI engine with your existing institutional framework and curriculum guidelines.",
    color: "from-indigo-500/20"
  },
  {
    number: "02",
    title: "Intelligence Training",
    desc: "Our models are fine-tuned to your specific educational requirements and student demographic profiles.",
    color: "from-green-500/20"
  },
  {
    number: "03",
    title: "Secure Deployment",
    desc: "Deployment across secure nodes with end-to-end encryption and institutional administrative control.",
    color: "from-sky-500/20"
  },
  {
    number: "04",
    title: "Predictive Insights",
    desc: "Real-time processing of learning data to generate actionable predictive performance metrics.",
    color: "from-indigo-500/20"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative w-full overflow-hidden bg-transparent">
      {/* Background Decor */}
      <div className="floating-shape top-1/4 -left-20 w-[600px] h-[600px] bg-primary/5 blur-[120px]" />
      <div className="floating-shape bottom-1/4 -right-20 w-[600px] h-[600px] bg-accent/5 blur-[120px]" />

      <div className="section-padding relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-6 px-6 py-2 glass-panel inline-block rounded-full border-white/50"
          >
            Our Process
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            Streamlined <span className="gradient-text">Implementation</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-text-muted font-medium max-w-2xl mx-auto leading-relaxed"
          >
            A systematic, engineering-led approach to transforming your educational infrastructure.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 md:px-12">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-[39px] md:left-[49px] top-10 bottom-10 w-[2px] bg-slate-200 hidden sm:block" />
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: 'calc(100% - 80px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[39px] md:left-[49px] top-10 w-[2px] bg-gradient-to-b from-primary via-accent to-secondary hidden sm:block z-10 shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
          />
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                className="flex flex-col sm:flex-row items-stretch sm:items-start gap-8 sm:gap-14 group"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                {/* Timeline Node */}
                <div className="hidden sm:flex relative z-20 pt-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-white border-2 border-slate-100 shadow-xl group-hover:border-primary group-hover:scale-110 transition-all duration-500 group-hover:rotate-6`}>
                    <span className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Glassmorphism Card */}
                <div className="flex-1 relative">
                  <div className="glass-card relative p-10 !rounded-[2.5rem] overflow-hidden flex flex-col justify-center h-full group-hover:shadow-[0_30px_60px_rgba(99,102,241,0.1)] transition-all duration-500">
                    <div className="card-glow" />
                    
                    <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-8">
                      {/* Mobile Icon & Number */}
                      <div className="sm:hidden flex items-center gap-6">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white border border-slate-100 shadow-lg`}>
                          <span className="text-xl font-bold text-primary">
                            {step.number}
                          </span>
                        </div>
                      </div>
                      
                      {/* Text Content */}
                      <div className="flex-1 border-l-0 sm:border-l-4 border-slate-100 sm:pl-10 group-hover:border-primary/40 transition-all duration-500">
                        <h4 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-primary transition-colors duration-300">
                          {step.title}
                        </h4>
                        <p className="text-text-muted text-base leading-relaxed font-medium group-hover:text-slate-600 transition-colors duration-300">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                    
                    {/* Step Highlight background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

