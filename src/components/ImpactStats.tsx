/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const stats = [
  { label: "Metric Tons Generated Annually", value: "53.6M", color: "text-primary-container" },
  { label: "Officially Recycled Globally", value: "17.4%", color: "text-secondary-container" },
  { label: "India's Global Rank in Generation", value: "#3", color: "text-tertiary-container" },
];

export default function ImpactStats() {
  return (
    <section className="py-32 bg-surface" id="impact">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="font-display text-6xl font-black mb-4">THE MAGNITUDE</h2>
          <div className="h-1 w-24 bg-primary-container mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`p-10 glass-card rounded-3xl border border-white/5 flex flex-col items-center text-center ${idx === 1 ? 'border-t-secondary-container/30' : ''}`}
            >
              <span className={`text-6xl font-black ${stat.color} font-display mb-4`}>{stat.value}</span>
              <p className="text-sm uppercase tracking-widest text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-surface-container/50 p-10 rounded-3xl border border-white/5 backdrop-blur-md">
            <h3 className="font-display text-xl font-bold mb-8 uppercase tracking-widest">Recycling Gap: India vs Global</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase">
                  <span>Global Potential</span>
                  <span>82.6% Lost</span>
                </div>
                <div className="h-4 bg-surface-variant rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "17.4%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-primary-container"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase">
                  <span>India Impact</span>
                  <span>95% Informal</span>
                </div>
                <div className="h-4 bg-surface-variant rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "5%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-secondary-container"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container/50 p-10 rounded-3xl border border-white/5 backdrop-blur-md flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#2a2a2a" strokeWidth="3" />
                <motion.path 
                  initial={{ strokeDasharray: "0, 100" }}
                  whileInView={{ strokeDasharray: "20, 100" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="#00ff88" 
                  strokeWidth="3" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-display">20%</span>
                <span className="text-[10px] uppercase text-white/40">Recycled</span>
              </div>
            </div>
            <div className="ml-10 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary-container rounded-full"></div>
                <span className="text-sm">Processed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-surface-variant rounded-full"></div>
                <span className="text-sm">Landfill/Leached</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
