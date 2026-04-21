/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  const team = [
    "Sonakshi Sarkar",
    "Tanishka Kothari",
    "Sparsh Jain",
    "Dheana Jain",
    "Kiaan Jain"
  ];

  return (
    <footer className="bg-[#0e0e0e] w-full border-t border-white/5">
      <div className="py-20 max-w-7xl mx-auto px-8 text-center">
        <div className="inline-block">
          <p className="font-display text-xs font-black tracking-[0.4em] text-white/40 uppercase mb-6">
            Group 8 | Class 10 | 2026–27
          </p>
          <div className="h-[1px] w-12 bg-primary-container/30 mx-auto mb-8"></div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 font-display text-sm md:text-base font-medium tracking-tight">
            {team.map((member, i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="text-primary-container hover:text-white transition-colors cursor-default">
                  {member}
                </span>
                {i < team.length - 1 && <span className="text-white/10 hidden md:inline">|</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="py-10 px-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1920px] mx-auto text-white/40">
        <div className="text-primary-container font-display font-bold text-lg uppercase tracking-wider">
          RE:GEN EARTH
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-xs tracking-wide">
          <a href="#" className="hover:text-secondary-container transition-colors">Sustainability Report</a>
          <a href="#" className="hover:text-secondary-container transition-colors">Global Certifications</a>
          <a href="#" className="hover:text-secondary-container transition-colors">Privacy Protocol</a>
          <a href="#" className="hover:text-secondary-container transition-colors">Impact Ledger</a>
        </div>
        <div className="text-[10px] tracking-widest text-center md:text-right uppercase">
          © 2024 RE:GEN EARTH. THE BIOLUMINESCENT GRID INITIATIVE.
        </div>
      </div>
    </footer>
  );
}
