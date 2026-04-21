/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Smartphone, Laptop, Tv, AlertTriangle } from "lucide-react";

export default function Intro() {
  return (
    <section className="py-32 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-tertiary-container font-black tracking-widest uppercase text-xs mb-4 block">01 / Introduction</span>
            <h2 className="font-display text-5xl font-bold mb-8">What exactly is <br/><span className="text-secondary-container">Electronic Waste?</span></h2>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
              Any item with a plug, battery, or electrical component that has reached the end of its useful life. From the smartphone in your pocket to the servers powering the cloud, everything eventually returns to the earth.
            </p>
            <div className="flex gap-4">
              <div className="p-4 rounded-xl glass-card border border-white/5 group hover:border-primary-container/30 transition-all cursor-default">
                <Smartphone className="w-10 h-10 text-primary-container mb-2" />
                <p className="text-sm font-bold">Mobile Devices</p>
              </div>
              <div className="p-4 rounded-xl glass-card border border-white/5 group hover:border-secondary-container/30 transition-all cursor-default">
                <Laptop className="w-10 h-10 text-secondary-container mb-2" />
                <p className="text-sm font-bold">Computing</p>
              </div>
              <div className="p-4 rounded-xl glass-card border border-white/5 group hover:border-tertiary-container/30 transition-all cursor-default">
                <Tv className="w-10 h-10 text-tertiary-container mb-2" />
                <p className="text-sm font-bold">Appliances</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary-container/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img 
              className="relative rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN4R9mUdAt6zQK40ZMWa9y-GPfZ_PPg1zMF0fEWxbe_zQ4KtRp00MvZHWZY0iH51nsFucDlfyTo76NYaioOHSQ_nor_aLwmukiI0reWA_ARwoiAM4ctTi-cG6Rjd7qN4o34pbxa-vCNJkNqw9n2Tk3IlwjvMQ8MWOOnKEMAvzawwMHdlirB7nWarnyS1W34kukNRmKNghP0BiPfAD6KiYKhhjysgTzo8YXBAVFPXm0sElC-B4x1wq1S2qGIRnXF8xgkdJ2mVgVY8_Y" 
              alt="Circuit board detail"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 right-6 p-6 glass-card rounded-2xl border border-white/10 max-w-xs shadow-xl">
              <h4 className="text-primary-container font-bold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Toxic Composition
              </h4>
              <p className="text-xs text-white/70">Lead, Mercury, Cadmium, and Brominated Flame Retardants leaching into our environment.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
