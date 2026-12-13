import { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  X,
  SearchX,
} from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/constants';
import {
  PRODUCTS,
  CONCURSOS_FILTRO,
  TIPOS_MATERIAL,
} from '../data/products';

interface MaterialsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  activeType: string;
  onTypeChange: (type: string) => void;
  onSelectProduct: (slug: string) => void;
}

export const Materials = ({
  activeCategory,
  onCategoryChange,
  activeType,
  onTypeChange,
  onSelectProduct,
}: MaterialsProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  const filteredItems = PRODUCTS.filter((item) => {
    const matchesCategory =
      activeCategory === 'Todos' || item.concurso === activeCategory;
    const matchesType =
      activeType === 'Todos' || item.tipoMaterial === activeType;
    return matchesCategory && matchesType;
  });

  const activeFiltersCount =
    (activeCategory !== 'Todos' ? 1 : 0) + (activeType !== 'Todos' ? 1 : 0);

  const clearAllFilters = () => {
    onCategoryChange('Todos');
    onTypeChange('Todos');
  };

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen]);

  const renderFilterGroups = () => (
    <div className="space-y-6">
      {/* Grupo: Concurso */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
          Concurso
        </h3>
        <div className="flex flex-col gap-2">
          {CONCURSOS_FILTRO.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={isActive}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-brand-yellow text-brand-black border-brand-yellow shadow-[0_0_16px_rgba(242,201,76,0.28)] font-bold'
                    : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:border-brand-yellow/40 hover:text-white'
                }`}
              >
                <span>{category}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-brand-black shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/10" />

      {/* Grupo: Tipo de material */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
          Tipo de material
        </h3>
        <div className="flex flex-col gap-2">
          {TIPOS_MATERIAL.map((type) => {
            const isActive = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onTypeChange(type)}
                aria-pressed={isActive}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-brand-yellow text-brand-black border-brand-yellow shadow-[0_0_16px_rgba(242,201,76,0.28)] font-bold'
                    : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:border-brand-yellow/40 hover:text-white'
                }`}
              >
                <span>{type}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-brand-black shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="materiais"
      className="py-24 lg:py-28 bg-brand-black text-white relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[30rem] h-[30rem] bg-brand-yellow/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30 rounded-full px-3.5 py-1 mb-4">
              <Sparkles className="text-brand-yellow" size={14} />
              <span className="text-brand-yellow text-xs font-bold tracking-widest uppercase">
                Vitrine de Materiais Estratégicos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight">
              ESTUDE COM QUEM{' '}
              <span className="text-brand-yellow">ENTREGA RESULTADO</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg mt-3 leading-relaxed">
              Materiais sintetizados, focados 100% no que as bancas mais cobram.
              Selecione sua área e acelere sua nomeação.
            </p>
          </div>

          {/* Navigation Controls */}
          {filteredItems.length > 1 && (
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Slide anterior"
                className="w-12 h-12 rounded-full border border-white/15 bg-white/5 hover:bg-brand-yellow hover:text-brand-black hover:border-brand-yellow text-white flex items-center justify-center transition-all duration-300 active:scale-90 shadow-lg backdrop-blur-sm group cursor-pointer"
              >
                <ChevronLeft
                  size={22}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Próximo slide"
                className="w-12 h-12 rounded-full border border-white/15 bg-white/5 hover:bg-brand-yellow hover:text-brand-black hover:border-brand-yellow text-white flex items-center justify-center transition-all duration-300 active:scale-90 shadow-lg backdrop-blur-sm group cursor-pointer"
              >
                <ChevronRight
                  size={22}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          )}
        </div>

        {/* Mobile / Tablet Filter Trigger */}
        <div className="flex lg:hidden items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex items-center gap-2.5 bg-[#181818] border border-white/15 hover:border-brand-yellow/50 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={16} className="text-brand-yellow" />
            <span>Filtrar</span>
            {activeFiltersCount > 0 && (
              <span className="bg-brand-yellow text-brand-black text-xs font-black px-2 py-0.5 rounded-full leading-none">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span>
              {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'material' : 'materiais'}
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-brand-yellow font-semibold hover:underline cursor-pointer"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Layout: Sidebar (Desktop) + Products Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside
            aria-label="Filtros de materiais"
            className="hidden lg:block bg-[#151515] border border-white/10 rounded-3xl p-6 sticky top-28 shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal size={18} className="text-brand-yellow" />
                <span className="text-base font-black uppercase tracking-wider text-white">
                  Filtros
                </span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-semibold text-brand-yellow hover:underline cursor-pointer"
                >
                  Limpar ({activeFiltersCount})
                </button>
              )}
            </div>

            {renderFilterGroups()}

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-zinc-400">
              Mostrando{' '}
              <span className="text-white font-bold">
                {filteredItems.length}
              </span>{' '}
              {filteredItems.length === 1 ? 'material' : 'materiais'}
            </div>
          </aside>

          {/* Products Area */}
          <div className="min-w-0">
            {filteredItems.length === 0 ? (
              <div className="bg-[#161616] border border-white/10 rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center min-h-[380px]">
                <div className="w-16 h-16 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow mb-5">
                  <SearchX size={32} />
                </div>
                <p className="text-lg sm:text-xl font-bold text-white mb-2">
                  Nenhum material encontrado para esse filtro.
                </p>
                <p className="text-sm text-zinc-400 mb-6 max-w-md">
                  Tente combinar outras opções de concurso ou tipo de material,
                  ou limpe os filtros para ver todo o catálogo.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn-primary py-3 px-6 text-sm cursor-pointer"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="relative overflow-hidden">
                <Swiper
                  key={`${activeCategory}-${activeType}-${filteredItems.length}`}
                  modules={[Autoplay]}
                  onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  observer={true}
                  observeParents={true}
                  resizeObserver={true}
                  spaceBetween={20}
                  slidesPerView={1}
                  rewind={filteredItems.length > 1}
                  allowTouchMove={true}
                  autoplay={
                    filteredItems.length > 1
                      ? {
                          delay: 2800,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                          stopOnLastSlide: false,
                        }
                      : false
                  }
                  speed={700}
                  breakpoints={{
                    640: { slidesPerView: 2, spaceBetween: 20 },
                    1280: { slidesPerView: 3, spaceBetween: 24 },
                  }}
                  className="w-full py-2"
                >
                  {filteredItems.map((item) => (
                    <SwiperSlide
                      key={item.id}
                      className="!h-auto flex items-stretch"
                    >
                      <div
                        onClick={() => onSelectProduct(item.slug)}
                        className="w-full h-full bg-[#181818] border border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.5)] hover:border-brand-yellow/40 hover:shadow-[0_18px_50px_rgba(242,201,76,0.15)] transition-all duration-400 group flex flex-col justify-between cursor-pointer"
                      >
                        {/* Image & Badges Banner */}
                        <div className="relative h-60 sm:h-64 p-4 flex items-center justify-center bg-gradient-to-b from-[#242424] via-[#1a1a1a] to-[#141414] overflow-hidden shrink-0 border-b border-white/5">
                          <div className="absolute inset-0 bg-brand-yellow/5 blur-2xl rounded-full scale-75 pointer-events-none" />

                          <img
                            src={item.imagem}
                            alt={item.nome}
                            className="h-full w-auto max-h-52 object-contain rounded-lg drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500 ease-out z-10"
                            referrerPolicy="no-referrer"
                          />

                          {/* Promotional Tag */}
                          {item.tag && (
                            <div className="absolute top-3.5 left-3.5 bg-brand-yellow text-brand-black text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_4px_15px_rgba(242,201,76,0.4)] z-20">
                              {item.tag}
                            </div>
                          )}

                          {/* Rating Pill */}
                          {item.avaliacao !== undefined && (
                            <div className="absolute top-3.5 right-3.5 bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md z-20">
                              <Star
                                size={12}
                                className="fill-brand-yellow text-brand-yellow"
                              />
                              <span>{item.avaliacao}</span>
                              {item.avaliacoes !== undefined && (
                                <span className="text-zinc-400 text-[10px]">
                                  ({item.avaliacoes})
                                </span>
                              )}
                            </div>
                          )}

                          {/* Category & Type Labels */}
                          <div className="absolute bottom-2 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-yellow bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm truncate">
                              {item.concurso}
                            </span>
                            <span className="text-[10px] font-semibold text-zinc-200 bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm truncate">
                              {item.tipoMaterial}
                            </span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                          <div>
                            <h3 className="text-lg font-bold mb-3 text-white group-hover:text-brand-yellow transition-colors duration-300 line-clamp-2 min-h-[3.25rem] flex items-start leading-snug">
                              {item.nome}
                            </h3>

                            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3 min-h-[3.9rem] mb-6">
                              {item.descricaoCurta}
                            </p>
                          </div>

                          {/* Price and CTA Anchor */}
                          <div className="mt-auto pt-4 border-t border-white/10">
                            <div className="flex items-end justify-between mb-4 min-h-[2.75rem]">
                              <div>
                                {item.precoAntigo && (
                                  <span className="text-xs text-zinc-500 line-through block">
                                    De {item.precoAntigo}
                                  </span>
                                )}
                                <span className="text-xs text-zinc-400">
                                  por apenas
                                </span>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-black text-brand-yellow font-display leading-none">
                                  {item.preco}
                                </div>
                                {item.parcelamento && (
                                  <span className="text-[11px] text-zinc-400 font-medium">
                                    ou {item.parcelamento}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Botão Ver detalhes (navegação SPA para /produto/<slug>) */}
                            <a
                              href={`/produto/${item.slug}`}
                              onClick={(e) => {
                                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                                e.preventDefault();
                                e.stopPropagation();
                                onSelectProduct(item.slug);
                              }}
                              className="w-full btn-primary py-3 px-4 text-sm font-black flex items-center justify-center gap-2 group/btn shadow-[0_4px_20px_rgba(242,201,76,0.25)] hover:shadow-[0_6px_25px_rgba(242,201,76,0.4)] transition-all"
                            >
                              <span>Ver detalhes</span>
                              <ArrowRight
                                size={17}
                                className="group-hover/btn:translate-x-1 transition-transform"
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Banner - Custom Mentorship / Request */}
        <div className="mt-14 bg-gradient-to-r from-zinc-900 via-[#1e1e1e] to-zinc-900 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Não encontrou o concurso dos seus sonhos?
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Nossa equipe pedagógica mapeia editais sob demanda. Fale agora
                com um dos nossos consultores.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
              'Olá, gostaria de solicitar um material específico!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary py-3 px-6 text-xs sm:text-sm whitespace-nowrap hover:border-brand-yellow/50 transition-all"
          >
            Solicitar Material Específico
          </a>
        </div>
      </div>

      {/* Mobile / Tablet Filter Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] lg:hidden flex"
            role="dialog"
            aria-modal="true"
            aria-label="Filtros de materiais"
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setIsDrawerOpen(false)}
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 w-[85%] max-w-xs h-full bg-[#151515] border-r border-white/10 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#1a1a1a]">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal size={18} className="text-brand-yellow" />
                  <span className="text-base font-black uppercase tracking-wider text-white">
                    Filtros
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Fechar filtros"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-grow">
                {renderFilterGroups()}
              </div>

              <div className="p-4 border-t border-white/10 bg-[#1a1a1a] flex items-center gap-2.5">
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-4 py-3 rounded-xl border border-white/15 text-zinc-200 text-xs font-bold hover:bg-white/10 cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 btn-primary py-3 px-4 text-xs sm:text-sm font-black cursor-pointer"
                >
                  Ver resultados ({filteredItems.length})
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
