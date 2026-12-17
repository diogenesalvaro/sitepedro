import { motion } from "motion/react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { HERO_IMAGE_URL, HERO_BG_IMAGE_URL, WHATSAPP_PHONE } from "../data/constants";

export const Hero = () => {
  return (
    /* Camada 1: Fundo preto base da seção */
    <section
      id="inicio"
      className="relative pt-32 pb-16 lg:pt-40 lg:pb-32 overflow-hidden bg-brand-black text-white"
    >
      {/* Camada 2: Imagem de fundo decorativa (fundo inteiro no mobile; ~68% à direita no desktop) */}
      <img
        src={HERO_BG_IMAGE_URL}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="absolute inset-y-0 right-0 left-0 lg:left-auto z-0 w-full lg:w-[68%] h-full object-cover object-top lg:object-[center_18%] pointer-events-none select-none lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_22%,black_48%,black_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_22%,black_48%,black_100%)]"
      />

      {/* Camada 3: Degradê escuro por cima da imagem (reforçado atrás do texto sem apagar o lado direito) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-black/70 lg:bg-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-brand-black via-brand-black/88 lg:via-brand-black/72 to-black/35 lg:to-black/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-brand-black via-transparent to-brand-black/70 pointer-events-none"
      />

      {/* Camada 4: Efeito colmeia existente reaproveitado */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 opacity-[0.07] lg:opacity-[0.11] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill-rule='evenodd' stroke='%23f2c94c' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
        }}
      />

      {/* Camada 5: Conteúdo do hero acima de todas as camadas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
        <div className="grid lg:grid-cols-[minmax(0,720px)_1fr] gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30 rounded-full px-4 py-1 mb-6 relative group cursor-default">
              <div className="absolute inset-0 bg-brand-yellow/20 blur-md rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <ShieldCheck
                className="text-brand-yellow relative z-10 drop-shadow-[0_0_5px_rgba(242,201,76,0.6)]"
                size={18}
                fill="rgba(242, 201, 76, 0.2)"
              />
              <span className="text-brand-yellow text-sm font-semibold uppercase tracking-wider relative z-10">
                MATERIAL 100% FOCADO NO EDITAL
              </span>
            </div>
            <h1 className="text-[clamp(2rem,3.8vw,3.75rem)] font-black leading-[1.08] tracking-normal text-balance max-w-[720px] mb-6 lg:mb-8">
              SUA&nbsp;APROVAÇÃO NA
              <span className="lg:hidden">&nbsp;</span>
              <br className="hidden lg:inline" />
              <span className="text-brand-yellow">
                CARREIRA&nbsp;POLICIAL{" "}
                <br className="hidden lg:inline" />
                COMEÇA&nbsp;AQUI.
              </span>
            </h1>
            <p className="text-base sm:text-xl lg:text-2xl text-zinc-200 mb-8 lg:mb-10 max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
              Sem perder tempo com conteúdo inútil. Materiais focados na sua
              aprovação rápida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#materiais"
                className="btn-primary inline-flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(242,201,76,0.3)] hover:shadow-[0_0_30px_rgba(242,201,76,0.5)] transition-all"
              >
                ACESSAR MATERIAIS <ArrowRight size={20} />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                  "Olá, gostaria de falar com um consultor sobre os materiais do Vade Concursos!"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:bg-white/10 text-white font-bold py-3 px-8 rounded-lg transition-all backdrop-blur-sm inline-flex items-center justify-center"
              >
                Falar com Consultor
              </a>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-zinc-300">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    className="w-8 h-8 rounded-full border-2 border-brand-black"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span>+2.000 alunos aprovados em todo Brasil</span>
            </div>
          </motion.div>

          {/* Brasão circular pulsante adequado sobre o novo fundo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]"
            >
              <div className="relative w-full aspect-square rounded-full border-[5px] border-brand-yellow/85 shadow-[0_0_45px_rgba(242,201,76,0.4)] overflow-hidden bg-brand-black flex items-center justify-center p-1.5">
                <div className="absolute inset-0 bg-brand-yellow/10 animate-pulse" />
                <img
                  src={HERO_IMAGE_URL}
                  alt="Brasão Vade Concursos"
                  className="w-[115%] h-[115%] object-cover object-top filter contrast-110 saturate-110 relative z-10"
                />
              </div>

              {/* Anéis pulsantes */}
              <motion.div
                animate={{ scale: [1, 1.32, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-[-18px] border-2 border-brand-yellow/30 rounded-full -z-10 pointer-events-none"
              />
              <motion.div
                animate={{ scale: [1, 1.16, 1], opacity: [0.75, 0.15, 0.75] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-[-9px] border border-brand-yellow/50 rounded-full -z-10 pointer-events-none"
              />

              {/* Glow sutil */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] bg-brand-yellow/20 rounded-full blur-[70px] -z-20 animate-pulse pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
