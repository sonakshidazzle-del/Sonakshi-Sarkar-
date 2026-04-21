/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Languages, Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/40 backdrop-blur-2xl">
      <div className="flex justify-between items-center px-8 py-6 max-w-[1920px] mx-auto">
        <div className="text-2xl font-black tracking-tighter text-[#00ff88] drop-shadow-[0_0_10px_rgba(0,255,136,0.4)] font-display uppercase">
          RE:GEN EARTH
        </div>
        <div className="hidden md:flex gap-8 items-center font-display tracking-tight font-bold uppercase">
          <a className="text-[#00ff88] border-b-2 border-[#00ff88] pb-1" href="#experience">
            Experience
          </a>
          <a className="text-white/70 hover:text-white transition-colors" href="#impact">
            Global Impact
          </a>
          <a className="text-white/70 hover:text-white transition-colors" href="#5rs">
            The 5Rs
          </a>
          <a className="text-white/70 hover:text-white transition-colors" href="#action">
            Take Action
          </a>
        </div>
        <div className="flex items-center gap-6">
          <Languages className="w-5 h-5 text-white/70 cursor-pointer hover:text-primary-container transition-colors" />
          <Search className="w-5 h-5 text-white/70 cursor-pointer hover:text-primary-container transition-colors" />
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-container to-secondary-container text-surface px-6 py-2 rounded-full font-bold uppercase text-sm tracking-widest"
          >
            Join Movement
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
