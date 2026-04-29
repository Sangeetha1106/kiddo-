import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Rocket, Sparkles } from 'lucide-react';

const Contact = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [2000, 3000], [0, 80]);
  const y2 = useTransform(scrollY, [2000, 3000], [0, -80]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-white text-text-main">
      {/* Background Decor */}
      <div className="floating-shape top-1/4 -left-20 w-[500px] h-[500px] bg-primary/5 blur-[120px]" />
      <div className="floating-shape bottom-1/4 -right-20 w-[600px] h-[600px] bg-accent/5 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px] -z-10 animate-pulse" />
      
      <div className="section-padding relative z-10">
        <div className="flex flex-col lg:flex-row gap-24">
          {/* Info Side */}
          <div className="flex-1">
            <motion.div
              style={{ y: y1 }}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="flex items-center gap-4 mb-12">
                <motion.div 
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className="bg-primary p-3 rounded-2xl shadow-[0_10px_30px_rgba(99,102,241,0.3)]"
                >
                  <Rocket className="text-white" size={28} />
                </motion.div>
                <span className="text-3xl font-bold tracking-tight text-primary">Kiddo</span>
              </div>
              
              <h2 className="text-4xl md:text-7xl font-bold mb-10 leading-[1.1]">
                Scale <span className="gradient-text">Excellence</span> <br />
                with AI
              </h2>
              
              <p className="text-xl text-text-muted mb-16 max-w-md leading-relaxed font-medium">
                Connect with our engineering team to explore how our intelligent learning infrastructure can transform your institution.
              </p>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  { icon: <Mail className="text-primary" size={20} />, label: "Technical Support", value: "support@kiddo.ai", color: "group-hover:text-primary" },
                  { icon: <Phone className="text-accent" size={20} />, label: "Institutional Sales", value: "+91 80 4567 8900", color: "group-hover:text-accent" },
                  { icon: <MapPin className="text-highlight" size={20} />, label: "Headquarters", value: "Silicon Valley, Bangalore", color: "group-hover:text-highlight" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={itemVariants}
                    className="group flex items-center gap-8 p-6 glass-card !rounded-2xl cursor-pointer"
                  >
                    <div className="card-glow" />
                    <div className="bg-slate-50 p-4 rounded-xl border border-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm">{item.icon}</div>
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5">{item.label}</p>
                      <p className={`text-xl font-bold text-slate-800 transition-colors duration-300 ${item.color}`}>{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="flex-1">
            <motion.div 
              style={{ y: y2 }}
              className="glass-card !rounded-[3rem] p-10 md:p-16 relative group h-full flex flex-col justify-center overflow-hidden border-white/60 shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="card-glow" />
              
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[100px] -z-10 group-hover:scale-150 transition-transform duration-1000" />
              
              <div className="mb-12">
                <h3 className="text-3xl font-bold mb-4 text-slate-800">Send a Request</h3>
                <p className="text-text-muted font-medium">Our team usually responds within 24 hours.</p>
              </div>

              <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                    <input 
                      type="text" 
                      className="input-field"
                      placeholder="Jane Cooper"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Work Email</label>
                    <input 
                      type="email" 
                      className="input-field"
                      placeholder="jane@institution.edu"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Inquiry Description</label>
                  <textarea 
                    rows="5"
                    className="input-field resize-none"
                    placeholder="Describe your institutional requirements..."
                  ></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary py-5 text-xl group relative overflow-hidden !rounded-2xl"
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    Submit Request <Send size={22} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>

        <div className="mt-40 pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-10 text-slate-400 font-bold text-[11px] tracking-[0.3em] relative z-10">
          <p>© 2026 KIDDO INTELLIGENCE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-primary transition-all duration-300 flex items-center gap-3 group">
              <Sparkles size={14} className="text-highlight group-hover:rotate-12 transition-transform" />
              PRIVACY PROTOCOLS
            </a>
            <a href="#" className="hover:text-primary transition-all duration-300">COMPLIANCE</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

