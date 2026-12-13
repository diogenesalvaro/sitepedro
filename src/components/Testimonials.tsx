import { Star, Quote } from "lucide-react";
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
            Quem estudou, <span className="text-brand-yellow">aprovou!</span>
          </h2>
          <p className="text-zinc-400">
            Relatos de alunos que se prepararam com os materiais do Vade Concursos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="bg-zinc-900/80 border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:border-brand-yellow/30 transition-all p-7 sm:p-8 rounded-3xl flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={16}
                        className="fill-brand-yellow text-brand-yellow"
                      />
                    ))}
                  </div>
                  {t.isPlaceholder && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-dashed border-zinc-500 text-zinc-400">
                      Placeholder
                    </span>
                  )}
                </div>

                <Quote size={24} className="text-brand-yellow/30 mb-3" />
                <p className="text-sm sm:text-base italic mb-8 text-zinc-300 leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-brand-yellow/15 border border-brand-yellow/40 text-brand-yellow font-black text-sm flex items-center justify-center shrink-0">
                  {getInitials(t.name)}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-white truncate">{t.name}</h4>
                  <p className="text-brand-yellow text-xs sm:text-sm font-semibold">
                    {t.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
