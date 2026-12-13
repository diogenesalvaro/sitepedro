import { ShieldCheck } from "lucide-react";

export const Guarantee = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-brand-black via-[#141414] to-brand-black text-white relative overflow-hidden border-y border-white/5">
      {/* Golden Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-brand-yellow/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="bg-gradient-to-br from-[#1c1c1c] to-[#121212] border-2 border-brand-yellow/30 rounded-3xl px-8 py-12 sm:px-14 sm:py-14 shadow-[0_20px_60px_rgba(0,0,0,0.7)] flex flex-col items-center">
          {/* Golden Shield Badge */}
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-brand-yellow/60 bg-gradient-to-br from-brand-yellow/20 via-black/40 to-transparent flex items-center justify-center shadow-[0_0_40px_rgba(242,201,76,0.3)] mb-6">
            <div className="absolute inset-2 rounded-full border border-dashed border-brand-yellow/40 animate-[spin_20s_linear_infinite]" />

            <div className="relative flex flex-col items-center text-center">
              <ShieldCheck
                size={52}
                className="text-brand-yellow drop-shadow-[0_0_15px_rgba(242,201,76,0.8)]"
              />
              <span className="text-2xl sm:text-3xl font-black text-white font-display mt-1 leading-none">
                7 DIAS
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-brand-yellow mt-0.5">
                DE GARANTIA
              </span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            Garantia de <span className="text-brand-yellow">7 dias</span>
          </h2>
        </div>
      </div>
    </section>
  );
};
