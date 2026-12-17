import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data/constants";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export const Testimonials = () => {
  return (
    <section
      id="depoimentos"
      className="py-24 lg:py-28 bg-brand-black text-white overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-yellow rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black uppercase mb-4">
            Quem estudou, <span className="text-brand-yellow">passou!</span>
          </h2>
          <p className="text-zinc-400">
            Relatos de alunos que se prepararam com os materiais do Vade Concursos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {TESTIMONIALS.map((t, index) => {
            const isFeatured = index === 1;

            return (
              <article
                key={t.id}
                className={`h-full rounded-3xl p-7 sm:p-8 border flex flex-col justify-between transition-all ${
                  isFeatured
                    ? "bg-[#141414] border-[#2A2A2E] shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
                    : "bg-[#FFFFFF] border-[#E7DFCE] shadow-[0_8px_28px_rgba(0,0,0,0.18)]"
                }`}
              >
                <div>
                  {/* 1. Cinco estrelas douradas (decorativas) */}
                  <div className="flex gap-1 mb-4" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={17}
                        className={
                          isFeatured
                            ? "fill-[#F5C518] text-[#F5C518]"
                            : "fill-[#D9A441] text-[#D9A441]"
                        }
                      />
                    ))}
                  </div>

                  {/* 2. Texto do depoimento entre aspas (semântica blockquote) */}
                  <blockquote
                    className={`text-sm sm:text-base italic leading-relaxed mb-6 ${
                      isFeatured ? "text-[#F5F1E8]" : "text-[#141414]"
                    }`}
                  >
                    "{t.text}"
                  </blockquote>
                </div>

                {/* 3. Avatar circular com iniciais + 4. Nome em negrito + 5. Selo abaixo */}
                <div className="flex flex-col items-start gap-2.5">
                  <div
                    aria-hidden="true"
                    className={`w-11 h-11 rounded-full font-black text-sm flex items-center justify-center shrink-0 ${
                      isFeatured
                        ? "bg-[#F5C518] text-[#141414]"
                        : "bg-[#141414] text-[#F5C518]"
                    }`}
                  >
                    {t.initials ?? getInitials(t.name)}
                  </div>

                  <div>
                    <h4
                      className={`font-bold text-base leading-tight ${
                        isFeatured ? "text-[#F5F1E8]" : "text-[#141414]"
                      }`}
                    >
                      {t.name}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm font-semibold mt-0.5 ${
                        isFeatured ? "text-[#D9A441]" : "text-[#9A6B14]"
                      }`}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
