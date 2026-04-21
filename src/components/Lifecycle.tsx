/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Factory, Smartphone, Trash2, Recycle } from "lucide-react";

const steps = [
  { icon: Factory, label: "Production", desc: "Resource extraction and global manufacturing", color: "bg-primary-container", onColor: "text-surface" },
  { icon: Smartphone, label: "Active Use", desc: "Digital lifecycle in homes and offices", color: "bg-secondary-container", onColor: "text-surface" },
  { icon: Trash2, label: "Disposal", desc: "The critical junction: Trash or Tech?", color: "bg-error", onColor: "text-surface" },
  { icon: Recycle, label: "Re-Birth", desc: "Certified recovery of precious metals", color: "bg-tertiary-container", onColor: "text-surface" },
];

export default function Lifecycle() {
  return (
    <section className="py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 text-center mb-16">
        <h2 className="font-display text-5xl font-bold uppercase tracking-tighter mb-4">The Circular Flow</h2>
        <p className="text-white/40">Visualizing the path from raw earth to digital waste</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-20 max-w-[1400px] mx-auto relative">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-container via-secondary-container to-tertiary-container -translate-y-1/2 z-0 opacity-20"></div>
        
        {steps.map((step, idx) => (
          <div key={idx} className="relative z-10 w-full md:w-1/4 p-6 glass-card rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:scale-105 transition-all duration-300">
            <div className={`w-16 h-16 rounded-full ${step.color} ${step.onColor} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] transition-all`}>
              <step.icon className="w-8 h-8" />
            </div>
            <h4 className="font-bold mb-2">{step.label}</h4>
            <p className="text-xs text-white/50">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
