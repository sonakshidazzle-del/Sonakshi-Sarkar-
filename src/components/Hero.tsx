/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" id="experience">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-40" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQIX6_LrZOu8J0RQH3VYU8a_8ibA7QWDEG38O8Z9ea3z-E_fk2jAemznYQPUrzHrw9KSnfyoZlH1Jq-2zUb5ZjDO9nUejUAy6q5Y0_9FQZWzjnU4CFvbY3W8pRsUIQy7vDrd2BRSM3dJ1dMi6R5NC6uP1-YCrYZsAbccJPhnZ0avWUT9SGNLIWBvA8bC3pwm8NwON7HeKUDke-mGx9C4XtR-B1rsiGReO5-4r10EGbTGdxsWy8cV7xm_EhbwEI8J1kvPyUBX01cryW" 
          alt="E-waste silhouette"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface to-surface"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase leading-none"
        >
          E-Waste: The <span className="text-primary-container">Hidden Cost</span> of Our Digital Life
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl font-light text-on-surface-variant max-w-2xl mx-auto mb-10"
        >
          Beneath the silicon and glass lies a toxic legacy. It's time to redefine our relationship with technology.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 136, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-container to-secondary-container text-surface px-10 py-5 rounded-full font-black text-lg uppercase tracking-tighter transition-all"
          >
            Join Movement
          </motion.button>
          
          <button className="flex items-center gap-2 text-white/70 hover:text-white px-10 py-5 rounded-full border border-white/10 glass-card transition-all">
            <PlayCircle className="w-6 h-6" />
            Explore The Data
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Initiate</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary-container to-transparent"></div>
      </motion.div>
    </section>
  );
}
