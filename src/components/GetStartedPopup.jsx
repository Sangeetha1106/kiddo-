import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, Sparkles } from 'lucide-react';

const GetStartedPopup = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for outside click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-xl"
          />

          {/* Popup Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed z-[60] bottom-0 right-0 w-full md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[480px] md:bottom-auto md:right-auto p-6"
          >
            <div className="glass-panel rounded-[3rem] overflow-hidden text-white transition-all duration-500">
              {/* Header */}
              <div className="relative p-10 pb-0">
                <button 
                  onClick={onClose}
                  className="absolute top-10 right-10 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-white/40" />
                </button>
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-kiddo-purple/20 p-4 rounded-2xl">
                    <Rocket className="text-kiddo-purple" size={32} />
                  </div>
                  <Sparkles className="text-kiddo-yellow animate-pulse" size={28} />
                </div>
                
                <h3 className="text-3xl font-black mb-2 leading-tight tracking-tight">
                  Join the <br />
                  <span className="gradient-text">Future of Learning</span>
                </h3>
                <p className="text-slate-400 font-medium">
                  Enter your details to start your free trial.
                </p>
              </div>

              {/* Form */}
              <form className="p-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-3">
                  <label className="text-xs font-black text-white/40 uppercase tracking-[0.2em] ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="input-field"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-white/40 uppercase tracking-[0.2em] ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="name@example.com"
                    className="input-field"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-white/40 uppercase tracking-[0.2em] ml-1">Grade / Class</label>
                  <select 
                    className="input-field appearance-none cursor-pointer"
                  >
                    <option>Select Grade</option>
                    <option>Class 1 - 5</option>
                    <option>Class 6 - 8</option>
                    <option>Class 9 - 10</option>
                    <option>Class 11 - 12</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -12px rgba(139, 92, 246, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary py-5 mt-4 text-xl tracking-wide"
                >
                  Start Your Journey <Sparkles size={20} className="ml-2" />
                </motion.button>
              </form>

              {/* Footer Decor */}
              <div className="h-3 bg-gradient-to-r from-kiddo-purple via-indigo-600 to-kiddo-skyblue" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GetStartedPopup;
