/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const rs = [
  { 
    id: "R1", 
    title: "REFUSE", 
    desc: "Say no to unnecessary tech upgrades and trendy gadgets you don't need.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvS1wth3CKbU8Ur5CHxbe6wUlDwp_DF-1hOJcYTDtgvVj8WjQi2Pt2eQ1wJhu2qfKdMY2xXeaduFIG0k4JGGZBXQxVBwrPI4B10JzX6sXb2YoJyOO2406snLRovoeDj8hh2bb6NpbjDDDVDI5OMLp0WjW7c-CouMTurA1jGsZXIzFlN4qRyZ_4zQGYKdjKv6Y0PrS9IPCXzUk6Y3lO3iY6rxKc78rt4W2mog9uUF4JkUwcrsNLA7ZOjKkict3NjYxWyVof5l3vPw7o",
    color: "text-primary-container"
  },
  { 
    id: "R2", 
    title: "REDUCE", 
    desc: "Minimize the number of devices you own. Choose multi-functional high-quality tech.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVS1wW2NVHVrPFTuytj1oe30FYZkrcKh6gUkYv-LI9wUGHDcxodzEZ_f5dvApqqNnxSxRyMdRgw-_rD3Rp8gx6zdG2rlNbMjEwFdt_O55hVSVXuL6HgPDvJaLcdU7Pc4es--vQlhPWaroqoAdRSL5XS-MdkLRASJvmDld-OPX5YID6OcU9MkL3UFik602LoF9O8jtwD88nih5FX1L1IO04_-wWpsRn7oSrA7jjVSwlW-uOAT_Hh3CAw6HX7tvpofffUjTN5aKSKPhqE",
    color: "text-secondary-container"
  },
  { 
    id: "R3", 
    title: "REUSE", 
    desc: "Pass on working devices to others. Second-hand is the first choice for our planet.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6Wm4OLok9kdyvFzznmZn-QEYxz5hejMZgcFKlUqDmibOgAVbBnOxpqjOVVaxrvQeRsC-B95GFyR_LuCgsI5QX-6uhktIVmQh1-pb2zx-vTwBDXZG0GMtFr_SKKaOrVgj2nldcoeuPMsBFdQh-QAOqnDjlNy3twz54W9ru0BN66KtedYyC5RIa1snCdtvJIK4rYWUAOXebCsp5jcnCmols9EmJaYXWF9YiAh4kcY8nNurAZj-1yvCfBZYmfYOoiuyOHyyvhZjnfCZq",
    color: "text-tertiary-container"
  },
  { 
    id: "R4", 
    title: "RECYCLE", 
    desc: "Only use certified recyclers to ensure toxic parts are handled with extreme care.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy-0d11lTZYWfJkebU6mFbgnkxNyx9E9xe2PDWuQ2aRhezIXIt9dAnUDyWMzBBt0IgeRbsiKO-9zEYb6O1dGzkIfUn62dN_TQ0TEj1QPAecDKMg035oWhUKMwbIZsAAdVb5QhL3-nh6TSKdBXWmIQ599TFlBVCafq9Gv-awgZwRIFyv2vBpV6_1ohlT8PiOsMhlO16H_rSOmb9_z2C4GqREWPTyBYkbMyxZxGDj6W6vVTRNPa4ZeCBPVNRk2C1JSKQ2_P8jSjK_d9x",
    color: "text-primary-container"
  },
  { 
    id: "R5", 
    title: "REPURPOSE", 
    desc: "Convert old devices into something new—servers, security cameras, or digital art.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTk3cVZMhQd8qWdAV0KmxWOGNgYX8oKP6XRk3Yim0ItalOvFLMzNtRN416uHXwjw7orS9gDJd9qOTMP3XGaZgn-rFzVNEXDN-07gLFcxJh3fyh5JU4jclHN_1DHAMlMLqqsTSzzWcIPnpg_t_DpV02FwETzOrMZVty35ulfYueJLA2BzBLcbTUEM-MH5zs2_BL_qdXrYylMtzpKBzzPc-g6TmMoRlbi16jITtPykqrIbKs8rH87UhmA4WsOLLhfDpPmIQ_71Pi8rDn",
    color: "text-secondary-container"
  },
];

export default function FiveRs() {
  return (
    <section className="py-32 bg-surface" id="5rs">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-display text-5xl font-bold mb-16 text-center">The Framework: <span className="text-primary-container">THE 5Rs</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {rs.map((r, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-surface-container transition-all hover:scale-[1.02] cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
              <img 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700" 
                src={r.img} 
                alt={r.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-6 right-6 z-20">
                <span className={`${r.color} text-xs font-black uppercase mb-2 block tracking-widest`}>{r.id}</span>
                <h3 className="text-3xl font-black font-display mb-4">{r.title}</h3>
                <p className="text-xs text-white/0 group-hover:text-white/80 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
