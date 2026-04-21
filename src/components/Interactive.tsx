/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CheckCircle, Rocket, Gamepad2 } from "lucide-react";

export default function Interactive() {
  return (
    <section className="py-32 bg-surface relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/5 blur-[160px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="p-12 glass-card rounded-3xl border border-white/10 flex flex-col justify-between backdrop-blur-xl">
            <div>
              <div className="flex justify-between items-start mb-8">
                <h3 className="font-display text-4xl font-bold">Knowledge Quiz</h3>
                <span className="px-3 py-1 bg-primary-container/20 text-primary-container rounded-full text-[10px] font-black tracking-widest uppercase">Level 1</span>
              </div>
              <p className="text-lg font-bold mb-10">How many tons of gold are estimated to be buried in global e-waste annually?</p>
              <div className="space-y-4">
                {["50 Tons", "Over 200 Tons", "Not significant"].map((choice, i) => (
                  <button 
                    key={i}
                    className="w-full py-4 px-6 rounded-xl bg-surface-variant/50 border border-white/5 hover:border-primary-container/50 transition-all text-left font-bold flex justify-between group"
                  >
                    <span>{choice}</span>
                    <CheckCircle className="w-5 h-5 opacity-0 group-hover:opacity-100 text-primary-container transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-12 flex justify-between items-center">
              <span className="text-xs text-white/40">Question 1 of 5</span>
              <button className="bg-primary-container text-surface px-8 py-3 rounded-full font-black uppercase text-xs">Next Question</button>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/20 to-tertiary-container/20 blur-2xl rounded-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative h-full glass-card rounded-3xl border border-white/10 p-12 flex flex-col items-center justify-center text-center backdrop-blur-xl">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gamepad2 className="w-20 h-20 text-secondary-container mb-6" />
              </motion.div>
              <h3 className="font-display text-4xl font-black mb-4 uppercase">Clean The Future</h3>
              <p className="text-on-surface-variant mb-10 max-w-sm">A mini-game where you sort falling e-waste items into the correct categories. High scores earn RE:GEN badges.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-surface px-12 py-5 rounded-full font-black uppercase tracking-tighter transition-all flex items-center gap-3"
              >
                Launch Mini-Game <Rocket className="w-5 h-5" />
              </motion.button>
              <div className="mt-8 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
                <span className="text-[10px] uppercase font-black text-white/40 tracking-widest">1,240 Players Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
