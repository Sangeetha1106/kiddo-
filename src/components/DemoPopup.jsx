import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, MapPin, Users, Star, ShieldCheck, Building, Sparkles } from 'lucide-react';

const DemoPopup = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[110] bg-slate-900/40 backdrop-blur-md"
          />

          {/* Popup Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed z-[120] inset-0 lg:inset-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-full h-full lg:h-auto lg:w-[1000px] flex items-center justify-center p-4 lg:p-0"
          >
            <div className="bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col lg:flex-row w-full max-h-[90vh] relative border border-white/60">
              
              {/* Close Button Mobile */}
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors lg:hidden z-20"
              >
                <X size={20} className="text-slate-600" />
              </button>

              {/* Left Side: Form */}
              <div className="flex-[1.4] p-8 md:p-14 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={16} className="text-primary animate-pulse" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Institutional Access</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4 leading-tight">
                    Book a <span className="gradient-text">Free Demo</span>
                  </h2>
                  <p className="text-slate-500 font-medium mb-10 max-w-md">
                    Schedule a personalized walkthrough with our engineering team to see how Kiddo can transform your school.
                  </p>
                </motion.div>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" onSubmit={(e) => e.preventDefault()}>
                  {/* School Name */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">School Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Greenwood High"
                      className="input-field"
                    />
                  </motion.div>

                  {/* Contact Person */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Contact Person</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Mrs. Sharma"
                      className="input-field"
                    />
                  </motion.div>

                  {/* Mobile Number */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="tel" 
                        placeholder="Enter mobile number"
                        className="input-field pl-16"
                      />
                    </div>
                  </motion.div>

                  {/* Email ID */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Email ID</label>
                    <div className="relative">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="email" 
                        placeholder="school@example.com"
                        className="input-field pl-16"
                      />
                    </div>
                  </motion.div>

                  {/* Location */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <select className="input-field pl-16 appearance-none cursor-pointer">
                        <option>Select City</option>
                        <option>Bangalore</option>
                        <option>Mumbai</option>
                        <option>Delhi</option>
                      </select>
                    </div>
                  </motion.div>

                  {/* Students */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Approx. Students</label>
                    <div className="relative">
                      <Users className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="number" 
                        placeholder="e.g. 500"
                        className="input-field pl-16"
                      />
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="md:col-span-2 pt-6"
                  >
                    <button className="w-full btn-primary py-5 text-xl !rounded-2xl">
                      Request Free Demo
                    </button>
                    <p className="text-center text-[9px] text-slate-400 mt-6 uppercase tracking-[0.3em] font-bold">
                      🔐 Your data is encrypted and secure
                    </p>
                  </motion.div>
                </form>
              </div>

              {/* Right Side: Decorative Panel */}
              <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary via-accent to-secondary p-14 flex-col justify-between relative overflow-hidden">
                {/* Close Button Desktop */}
                <button 
                  onClick={onClose}
                  className="absolute top-10 right-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 text-white z-20 group"
                >
                  <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[100px] -z-0" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/10 blur-[80px] -z-0" />

                <div className="relative z-10">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 mb-10 inline-block shadow-2xl"
                  >
                    <ShieldCheck className="text-white" size={42} />
                  </motion.div>
                  <motion.h3 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl font-bold text-white mb-6 leading-tight"
                  >
                    Future of <span className="text-slate-900/30">Education</span> is Here
                  </motion.h3>
                  <motion.p 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-white/80 text-xl font-medium leading-relaxed"
                  >
                    Experience how AI can transform your classrooms while keeping students safe.
                  </motion.p>
                </div>

                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="relative z-10"
                >
                  <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-[0_30px_60px_rgba(0,0,0,0.1)] space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-2xl">
                        <Building className="text-primary" size={26} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-lg">Join 1000+ Schools</p>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Trusted by top educators</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((_, i) => (
                        <Star key={i} size={18} className="fill-highlight text-highlight" />
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Background Illustration Decor */}
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DemoPopup;

