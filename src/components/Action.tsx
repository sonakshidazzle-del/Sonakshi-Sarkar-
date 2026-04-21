/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, MapPin, ArrowRight } from "lucide-react";

export default function Action() {
  return (
    <section className="py-32 bg-surface" id="action">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <h2 className="font-display text-6xl font-black mb-6 uppercase">Become the <span className="text-primary-container">Solution</span></h2>
        <p className="text-xl text-on-surface-variant mb-16">Awareness is just the beginning. Action creates the legacy.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="p-8 rounded-3xl glass-card border border-white/5 hover:border-primary-container/40 transition-all group cursor-pointer">
            <Heart className="w-10 h-10 text-primary-container mb-4" />
            <h4 className="text-xl font-bold mb-2">Donate for Education</h4>
            <p className="text-sm text-white/50 mb-6">Your functional old tech can empower a student in an underserved community.</p>
            <div className="text-primary-container font-black uppercase text-xs tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              Donate Now <ArrowRight className="w-4 h-4" />
            </div>
          </div>
          <div className="p-8 rounded-3xl glass-card border border-white/5 hover:border-secondary-container/40 transition-all group cursor-pointer">
            <MapPin className="w-10 h-10 text-secondary-container mb-4" />
            <h4 className="text-xl font-bold mb-2">Locate Drop-off Points</h4>
            <p className="text-sm text-white/50 mb-6">Find certified RE:GEN hubs near you for safe, environmental disposal.</p>
            <div className="text-secondary-container font-black uppercase text-xs tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              Find Hubs <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
