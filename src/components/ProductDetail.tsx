import { useEffect, type MouseEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Star,
  MessageCircle,
  SearchX,
  Lock,
  Download,
} from "lucide-react";
import { Logo } from "./Logo";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_PHONE } from "../data/constants";
import type { Product } from "../data/products";

interface ProductDetailProps {
  product?: Product;
  onBack: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenPrivacy: () => void;
}

export const ProductDetail = ({
  product,
  onBack,
  onNavigateSection,
  onOpenPrivacy,
}: ProductDetailProps) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title = product
      ? `${product.nome} | Vade Concursos`
      : "Produto não encontrado | Vade Concursos";

    return () => {
      document.title = "VADE CONCURSOS";
    };
  }, [product]);

  const handleBackClick = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    onBack();
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-brand-black text-white font-sans selection:bg-brand-yellow selection:text-brand-black flex flex-col">
      {/* Header simplificado */}
      <header className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur-sm border-b border-brand-yellow/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={handleBackClick}
            className="flex items-center gap-3 group cursor-pointer"
            aria-label="Voltar para a página inicial"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <Logo
                size="md"
                className="border-2 border-brand-yellow shadow-[0_0_15px_rgba(242,201,76,0.4)]"
              />
            </motion.div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter">
              VADE <span className="text-brand-yellow">CONCURSOS</span>
            </span>
          </a>

          <button
            type="button"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-zinc-200 hover:text-brand-yellow border border-white/15 hover:border-brand-yellow/50 bg-white/5 px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Voltar</span>
          </button>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-grow relative py-10 sm:py-14 lg:py-16">
        <div className="absolute top-16 left-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-16 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {!product ? (
            <div className="bg-[#161616] border border-white/10 rounded-3xl p-10 sm:p-16 text-center max-w-2xl mx-auto my-8">
              <div className="w-16 h-16 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow mx-auto mb-6">
                <SearchX size={34} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase mb-3">
                Produto não encontrado
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base mb-8 leading-relaxed">
                O material que você procurou não está disponível ou o endereço
                foi alterado. Volte à vitrine para ver todos os materiais
                ativos.
              </p>
              <button
                type="button"
                onClick={handleBackClick}
                className="btn-primary py-3.5 px-8 text-sm font-black inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft size={18} />
                <span>Voltar para a vitrine</span>
              </button>
            </div>
          ) : (
            <>
              {/* Breadcrumb / Voltar */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleBackClick}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-brand-yellow transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} />
                  <span>Voltar para a vitrine</span>
                </button>

                <div className="flex items-center gap-2 text-xs">
                  <span className="bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30 font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {product.concurso}
                  </span>
                  <span className="bg-white/5 text-zinc-300 border border-white/10 font-semibold px-3 py-1 rounded-full">
                    {product.tipoMaterial}
                  </span>
                </div>
              </div>

              {/* Grade Responsiva: imagem em cima no mobile, 2 colunas no desktop */}
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-8 lg:gap-12 items-start">
                {/* Coluna da Capa */}
                <div className="bg-gradient-to-b from-[#242424] via-[#181818] to-[#121212] border border-white/10 rounded-3xl p-6 sm:p-10 flex items-center justify-center relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                  <div className="absolute inset-0 bg-brand-yellow/10 blur-3xl rounded-full scale-75 pointer-events-none" />

                  {product.tag && (
                    <div className="absolute top-5 left-5 bg-brand-yellow text-brand-black text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-[0_4px_15px_rgba(242,201,76,0.4)] z-20">
                      {product.tag}
                    </div>
                  )}

                  {product.avaliacao !== undefined && (
                    <div className="absolute top-5 right-5 bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md z-20">
                      <Star
                        size={13}
                        className="fill-brand-yellow text-brand-yellow"
                      />
                      <span>{product.avaliacao}</span>
                      {product.avaliacoes !== undefined && (
                        <span className="text-zinc-400 text-[11px]">
                          ({product.avaliacoes})
                        </span>
                      )}
                    </div>
                  )}

                  <img
                    src={product.imagem}
                    alt={product.nome}
                    className="w-full max-w-sm max-h-[420px] object-contain rounded-xl drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] relative z-10"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Coluna de Informações e Compra */}
                <div className="flex flex-col">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight mb-4">
                    {product.nome}
                  </h1>

                  {/* Bloco de Preço + CTA Principal (bem visível no mobile) */}
                  <div className="bg-[#161616] border border-brand-yellow/30 rounded-2xl p-5 sm:p-6 mb-7 shadow-[0_12px_35px_rgba(0,0,0,0.45)]">
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                      <div>
                        {product.precoAntigo && (
                          <span className="text-sm text-zinc-500 line-through block">
                            De {product.precoAntigo}
                          </span>
                        )}
                        <span className="text-xs text-zinc-400">
                          Investimento promocional
                        </span>
                      </div>

                      <div className="text-right">
                        <div className="text-3xl sm:text-4xl font-black text-brand-yellow font-display leading-none">
                          {product.preco}
                        </div>
                        {product.parcelamento && (
                          <span className="text-xs sm:text-sm text-zinc-300 font-medium block mt-1">
                            ou {product.parcelamento}
                          </span>
                        )}
                      </div>
                    </div>

                    <a
                      href={product.linkCheckout}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full btn-primary py-4 px-6 text-base font-black flex items-center justify-center gap-2.5 group shadow-[0_4px_25px_rgba(242,201,76,0.3)] hover:shadow-[0_8px_32px_rgba(242,201,76,0.5)] transition-all"
                    >
                      <span>Quero esse material</span>
                      <ArrowRight
                        size={19}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </a>

                    <a
                      href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                        `Olá! Tenho uma dúvida sobre o material: ${product.nome}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-3 border border-white/15 hover:border-brand-yellow/50 hover:bg-white/5 text-zinc-200 font-semibold text-sm py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={17} className="text-brand-yellow" />
                      <span>Tirar dúvida no WhatsApp</span>
                    </a>

                    <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock size={13} className="text-brand-yellow" />
                        Checkout seguro via <strong className="text-zinc-200">Kiwify</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-brand-yellow" />
                        7 dias de garantia
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Download size={13} className="text-brand-yellow" />
                        Acesso imediato em PDF
                      </span>
                    </div>
                  </div>

                  {/* Descrição completa */}
                  <div className="mb-7">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow mb-3">
                      Sobre este material
                    </h2>
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                      {product.descricaoCompleta}
                    </p>
                  </div>

                  {/* Destaques / O que vem no material */}
                  {product.destaques && product.destaques.length > 0 && (
                    <div className="bg-[#151515] border border-white/10 rounded-2xl p-5 sm:p-6">
                      <h2 className="text-sm font-bold uppercase tracking-widest text-white mb-4">
                        O que você vai receber
                      </h2>
                      <ul className="space-y-3">
                        {product.destaques.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-zinc-200"
                          >
                            <CheckCircle2
                              size={18}
                              className="text-brand-yellow shrink-0 mt-0.5"
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer onOpenPrivacy={onOpenPrivacy} onNavigateSection={onNavigateSection} />
      <WhatsAppButton />
    </div>
  );
};
