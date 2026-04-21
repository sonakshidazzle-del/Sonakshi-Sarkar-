/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Gavel } from "lucide-react";

export default function Solutions() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 bg-surface-container/30 p-12 rounded-3xl border border-white/5 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container/5 blur-3xl"></div>
            <h3 className="font-display text-3xl font-bold mb-8">Scenario: India's Position</h3>
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <img 
                  className="rounded-xl opacity-80" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo5BrsN3HKgKAyYZwaRR1ZirZlKMjrm2w1J1cZoxriBKjw9vxpk2dKWZwNDBL0VE7TSP1HDEEwd9X0-J3tqsvqGLDaz-kzfZiRX5KR-pypBHA_hFMM0TFDXts2ksRW-PUtt8U-gO7z0Ue9ObOK-nmeAKauienwH8xmf1zt5ITySi16b3lpju12VdWrsAwJDHNfV6i1hKpCcd9SZkxe0CfQNwZVKKqfpJSceh0xHjhlNjtxZAODRJY8K4ROfk19D_phE4pm-e96uWwj" 
                  alt="India Tech Hubs"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="p-4 border-l-2 border-secondary-container bg-secondary-container/5">
                  <p className="text-xs font-black uppercase text-secondary-container mb-1">Urban Hotspots</p>
                  <p className="text-sm font-bold">Maharashtra, Tamil Nadu, and UP contribute 40% of India's waste.</p>
                </div>
                <div className="p-4 border-l-2 border-primary-container bg-primary-container/5">
                  <p className="text-xs font-black uppercase text-primary-container mb-1">Growth Forecast</p>
                  <p className="text-sm font-bold">India's e-waste is growing at 30% annually, outpacing infrastructure.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container/30 p-12 rounded-3xl border border-white/5 flex flex-col justify-between backdrop-blur-sm">
            <div>
              <Gavel className="w-10 h-10 text-tertiary-container mb-6" />
              <h3 className="font-display text-3xl font-bold mb-4 uppercase">E-Waste Rules 2022</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                Indian law now mandates **Extended Producer Responsibility (EPR)**. Manufacturers are responsible for the entire lifecycle of their products.
              </p>
              <ul className="space-y-3 text-xs font-bold text-white/80">
                <li className="flex gap-2"><span className="text-tertiary-container">✓</span> Mandatory Collection Targets</li>
                <li className="flex gap-2"><span className="text-tertiary-container">✓</span> Formal Registration of Recyclers</li>
                <li className="flex gap-2"><span className="text-tertiary-container">✓</span> Ban on Toxic Disposal in Trash</li>
              </ul>
            </div>
            <button className="mt-10 w-full py-4 border border-tertiary-container/30 rounded-xl text-tertiary-container hover:bg-tertiary-container hover:text-surface transition-all uppercase text-xs font-black tracking-widest">
              Download Compliance PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
