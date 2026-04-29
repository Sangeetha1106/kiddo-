import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Lock, Heart } from 'lucide-react';

const safetyFeatures = [
  {
    title: "Privacy Compliant",
    desc: "Strict adherence to international data privacy and child safety standards.",
    icon: <ShieldCheck size={32} />,
    color: "text-primary",
    glow: "bg-primary/20"
  },
  {
    title: "AI Integrity",
    desc: "Advanced neural filters ensure all interactions remain safe and constructive.",
    icon: <Eye size={32} />,
    color: "text-accent",
    glow: "bg-accent/20"
  },
  {
    title: "Institutional Control",
    desc: "Granular administrative tools for comprehensive oversight and management.",
    icon: <Lock size={32} />,
    color: "text-highlight",
    glow: "bg-highlight/20"
  },
  {
    title: "Encrypted Learning",
    desc: "End-to-end encryption for all user data and communication channels.",
    icon: <Heart size={32} />,
    color: "text-secondary",
    glow: "bg-secondary/20"
  }
];

const Safety = () => {
  return (
    <section id="safety" className="relative w-full py-32 bg-transparent">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6"
          >
            Architecture
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-10"
          >
            Built for <span className="gradient-text">Reliability</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-text-muted leading-relaxed font-medium"
          >
            We engineer our platform with a security-first mindset. Kiddo integrates enterprise-grade safety protocols with advanced AI to create a secure learning environment.
          </motion.p>
        </div>

        {/* Vertical Timeline UI */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-slate-100 hidden md:block" />
          
          <div className="space-y-24">
            {safetyFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative flex flex-col md:flex-row items-start gap-12 group"
              >
                {/* Timeline Step Icon */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.05)] ${feature.color}`}>
                    {feature.icon}
                  </div>
                  {/* Step Glow */}
                  <div className={`absolute inset-0 ${feature.glow} rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                </div>

                {/* Content Layout */}
                <div className="flex-1 pt-2 transition-all duration-500 group-hover:translate-x-4">
                  <h3 className={`text-3xl font-bold mb-4 transition-colors duration-300 ${feature.color.replace('text-', 'group-hover:text-')}`}>
                    {feature.title}
                  </h3>
                  <p className="text-xl text-text-muted leading-relaxed font-medium max-w-2xl">
                    {feature.desc}
                  </p>
                </div>

                {/* Mobile Connector */}
                <div className="md:hidden absolute left-8 top-16 bottom-0 w-[2px] bg-slate-100 -z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Safety;



