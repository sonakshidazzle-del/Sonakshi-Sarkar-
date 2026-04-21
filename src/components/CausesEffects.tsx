/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingCart, Hammer, Droplets, Wind } from "lucide-react";

export default function CausesEffects() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-16">
            <div>
              <h2 className="font-display text-5xl font-bold mb-10"><span className="text-secondary-container">Root Causes</span> of the Crisis</h2>
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
                    <ShoppingCart className="w-6 h-6 text-secondary-container" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Extreme Consumerism</h4>
                    <p className="text-on-surface-variant text-sm">The "New Model Every Year" culture drives hyper-accelerated disposal cycles.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
                    <Hammer className="w-6 h-6 text-secondary-container" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Planned Obsolescence</h4>
                    <p className="text-on-surface-variant text-sm">Devices engineered to fail or become unrepairable after a short period.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="font-display text-5xl font-bold mb-10"><span className="text-error">Toxic Effects</span> on Earth</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-surface-container/50 rounded-2xl border-l-4 border-error/50 backdrop-blur-sm">
                  <Droplets className="w-6 h-6 text-error mb-2" />
                  <h4 className="font-bold text-white">Water Leaching</h4>
                  <p className="text-xs text-white/40">Heavy metals seep into ground water reservoirs.</p>
                </div>
                <div className="p-6 bg-surface-container/50 rounded-2xl border-l-4 border-error/50 backdrop-blur-sm">
                  <Wind className="w-6 h-6 text-error mb-2" />
                  <h4 className="font-bold text-white">Air Toxicity</h4>
                  <p className="text-xs text-white/40">Open burning of wires releases carcinogenic dioxins.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden min-h-[600px] group transition-all duration-700">
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsedcrmyBtNdbMWLDNccbVllVnp8IEGy6VvlP45N03WJcRaBxm51cFlgrZ2L1Un4enLro2jgBoqTg85xmCBaP6TrJvD0otsJPK1Eqq1KmbsofF_Du8i05iR6w7US53V3p7M7p2vzQnR8RWhi5pSOHzryY2OwaaDTlmcs5kLH8o7Ky9T8vgixFAkbQfpw4PXio378Zk2MrIZB_BxZ0cVt76cBjEpxbxF3LOK_eenfI-MAa_uPnKWzzXIazADMtklyLp-OeoItDIJusC" 
              alt="E-waste landfill"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 right-10 p-8 glass-card border border-white/10 rounded-2xl">
              <h4 className="text-white font-bold text-2xl mb-2">The Biological Toll</h4>
              <p className="text-on-surface-variant text-sm">Exposure leads to irreversible damage to the nervous system, kidneys, and brain development in children living near informal recycling hubs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
