/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function CaseStudy() {
  return (
    <section className="py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/10 blur-[120px] rounded-full"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-primary-container font-black uppercase tracking-widest text-xs mb-4 block">Case Study: Human Impact</span>
            <h2 className="font-display text-5xl font-bold mb-8 italic">"From Streets to Sustainability"</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-xl text-white/80 leading-relaxed mb-6 font-light">
                In the slums of Seelampur, Raju once scavenged bare-handed through burning piles of mercury-laden waste. His health was failing, and his future was bleak. 
              </p>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                Through our initiative, Raju was trained as a certified e-waste handler. Today, he operates a safe dismantling unit, earning three times more while protecting the soil of his neighborhood. This isn't just about tech; it's about dignity.
              </p>
              <div className="flex items-center gap-6">
                <img 
                  className="w-16 h-16 rounded-full object-cover grayscale" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDceviGIXJ6f1Lp3cSeEHEmmY95Z94UvuEqH5A-dp0G6wXQBzfQkOVbnR0eU9HGJvtgsmUVhAgu9FhWRX3g7Kfkj1qsRxZgP74FVsIC25eZ4Qw0lBxOe3b0sQ4YnYOT00YQ4-kSz5AGyW8s0ti6rQZ01f4O5jSJAvKp4ueNX9taeZRqL76BmPV8axgS3OCCwi_RqJfjNfZ_z_ki22GIjCjl2jiMxZpLvnbC6K5BwOPg8klhqJTKEImhUVPj7eYiLSu2C1avx6UAY8BP" 
                  alt="Raju K."
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-bold">Raju K.</h5>
                  <p className="text-xs text-white/40">Lead Handler, RE:GEN Certified Unit</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 rounded-3xl overflow-hidden glass-card p-4 border border-white/10">
            <img 
              className="rounded-2xl w-full h-[500px] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcv38bd2S7eyZynlceGHwncaJ7a_3cJ6EU_RmFy42GNmMpE5QysSVWZ0k8FE0sJHAolCirGEX87NgH6sfH3LdlQVOTtUvffneynahJAnPW6UJOoLwcxkT1k0Gv4AJTZve5KF3Y5-tO4yRCm-9JiipOuBMtVlNs_PJae_LpAsu_TIn8gG7Q6ICNHQcsbWmfDYKPsJbWP02DSZAguUtMz-DBERIL6hm5OpVbZVQB2jHmRtFSZjlReTRkRLNIE9hFp-SsxaCoEhGRw_8C" 
              alt="Formal recycling lab"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
