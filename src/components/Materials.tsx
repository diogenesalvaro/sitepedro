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
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5F1E8] mb-3">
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
                    ? 'bg-[#F5C518] text-[#141414] border-[#F5C518] shadow-[0_0_16px_rgba(245,197,24,0.28)] font-bold'
                    : 'bg-transparent text-[#B8B2A7] border-[#2A2A2E] hover:border-[#F5C518]/60 hover:text-[#F5F1E8]'
                }`}
              >
                <span>{category}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#141414] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#2A2A2E]" />

      {/* Grupo: Tipo de material */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5F1E8] mb-3">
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
                    ? 'bg-[#F5C518] text-[#141414] border-[#F5C518] shadow-[0_0_16px_rgba(245,197,24,0.28)] font-bold'
                    : 'bg-transparent text-[#B8B2A7] border-[#2A2A2E] hover:border-[#F5C518]/60 hover:text-[#F5F1E8]'
                }`}
              >
                <span>{type}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#141414] shrink-0" />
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
      className="py-24 lg:py-28 bg-[#FAF7F0] text-[#141414] border-y border-[#E7DFCE] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#9A6B14]/10 border border-[#9A6B14]/30 rounded-full px-3.5 py-1 mb-4">
              <Sparkles className="text-[#9A6B14]" size={14} />
              <span className="text-[#9A6B14] text-xs font-bold tracking-widest uppercase">
                Vitrine de Materiais Estratégicos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#141414]">
              ESTUDE COM QUEM{' '}
              <span className="text-[#9A6B14]">ENTREGA RESULTADO</span>
            </h2>
            <p className="text-[#5C574E] text-base sm:text-lg mt-3 leading-relaxed">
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
                className="w-12 h-12 rounded-full bg-[#141414] hover:bg-black text-[#F5C518] flex items-center justify-center transition-all duration-300 active:scale-90 shadow-md group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B14]"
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
                className="w-12 h-12 rounded-full bg-[#141414] hover:bg-black text-[#F5C518] flex items-center justify-center transition-all duration-300 active:scale-90 shadow-md group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B14]"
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
            className="inline-flex items-center gap-2.5 bg-[#0A0A0B] border border-[#2A2A2E] hover:border-[#F5C518] text-[#F5F1E8] font-bold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={16} className="text-[#F5C518]" />
            <span>Filtrar</span>
            {activeFiltersCount > 0 && (
              <span className="bg-[#F5C518] text-[#141414] text-xs font-black px-2 py-0.5 rounded-full leading-none">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3 text-xs text-[#5C574E] font-medium">
            <span>
              {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'material' : 'materiais'}
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[#9A6B14] font-semibold hover:underline cursor-pointer"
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
            className="hidden lg:block bg-[#0A0A0B] border border-[#2A2A2E] rounded-3xl p-6 sticky top-28 shadow-[0_14px_34px_rgba(10,10,11,0.18)]"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#2A2A2E]">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal size={18} className="text-[#F5C518]" />
                <span className="text-base font-black uppercase tracking-wider text-[#F5F1E8]">
                  Filtros
                </span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-semibold text-[#F5C518] hover:underline cursor-pointer"
                >
                  Limpar ({activeFiltersCount})
                </button>
              )}
            </div>

            {renderFilterGroups()}

            <div className="mt-6 pt-4 border-t border-[#2A2A2E] text-xs text-[#B8B2A7]">
              Mostrando{' '}
              <span className="text-[#F5F1E8] font-bold">
                {filteredItems.length}
              </span>{' '}
              {filteredItems.length === 1 ? 'material' : 'materiais'}
            </div>
          </aside>

          {/* Products Area */}
          <div className="min-w-0">
            {filteredItems.length === 0 ? (
              <div className="bg-white border border-[#E7DFCE] rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center min-h-[380px] shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-[#9A6B14]/10 border border-[#9A6B14]/30 flex items-center justify-center text-[#9A6B14] mb-5">
                  <SearchX size={32} />
                </div>
                <p className="text-lg sm:text-xl font-bold text-[#141414] mb-2">
                  Nenhum material encontrado para esse filtro.
                </p>
                <p className="text-sm text-[#5C574E] mb-6 max-w-md">
                  Tente combinar outras opções de concurso ou tipo de material,
                  ou limpe os filtros para ver todo o catálogo.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="bg-[#141414] hover:bg-black text-[#F5C518] font-bold py-3 px-6 rounded-lg text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B14]"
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
                        className="w-full h-full bg-[#FFFFFF] border border-[#E7DFCE] rounded-3xl overflow-hidden shadow-[0_6px_22px_rgba(20,20,20,0.06)] hover:border-[#D9A441] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,20,20,0.1)] transition-all duration-300 group flex flex-col justify-between cursor-pointer"
                      >
                        {/* Image & Badges Banner */}
                        <div className="relative h-60 sm:h-64 p-4 flex items-center justify-center bg-[#FAF7F0] overflow-hidden shrink-0 border-b border-[#E7DFCE]">
                          <img
                            src={item.imagem}
                            alt={item.nome}
                            className="h-full w-auto max-h-52 object-contain rounded-lg drop-shadow-[0_10px_20px_rgba(20,20,20,0.18)] group-hover:scale-105 transition-transform duration-500 ease-out z-10"
                            referrerPolicy="no-referrer"
                          />

                          {/* Promotional Tag */}
                          {item.tag && (
                            <div className="absolute top-3.5 left-3.5 bg-[#F5C518] text-[#141414] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-20">
                              {item.tag}
                            </div>
                          )}

                          {/* Rating Pill */}
                          {item.avaliacao !== undefined && (
                            <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-sm border border-[#E7DFCE] text-[#141414] text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm z-20">
                              <Star
                                size={12}
                                className="fill-[#D9A441] text-[#D9A441]"
                              />
                              <span>{item.avaliacao}</span>
                              {item.avaliacoes !== undefined && (
                                <span className="text-[#5C574E] text-[10px]">
                                  ({item.avaliacoes})
                                </span>
                              )}
                            </div>
                          )}

                          {/* Category & Type Labels */}
                          <div className="absolute bottom-2 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A5510] bg-[#FBF0D3] px-2 py-0.5 rounded truncate">
                              {item.concurso}
                            </span>
                            <span className="text-[10px] font-semibold text-[#7A5510] bg-[#FBF0D3] px-2 py-0.5 rounded truncate">
                              {item.tipoMaterial}
                            </span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                          <div>
                            <h3 className="text-lg font-bold mb-3 text-[#141414] group-hover:text-[#9A6B14] transition-colors duration-300 line-clamp-2 min-h-[3.25rem] flex items-start leading-snug">
                              {item.nome}
                            </h3>

                            <p className="text-xs sm:text-sm text-[#5C574E] leading-relaxed line-clamp-3 min-h-[3.9rem] mb-6">
                              {item.descricaoCurta}
                            </p>
                          </div>

                          {/* Price and CTA Anchor */}
                          <div className="mt-auto pt-4 border-t border-[#E7DFCE]">
                            <div className="flex items-end justify-between mb-4 min-h-[2.75rem]">
                              <div>
                                {item.precoAntigo && (
                                  <span className="text-xs text-[#9A948A] line-through block">
                                    De {item.precoAntigo}
                                  </span>
                                )}
                                <span className="text-xs text-[#5C574E]">
                                  por apenas
                                </span>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-black text-[#9A6B14] font-display leading-none">
                                  {item.preco}
                                </div>
                                {item.parcelamento && (
                                  <span className="text-[11px] text-[#5C574E] font-medium">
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
                              className="w-full bg-[#141414] hover:bg-black text-[#F5C518] py-3 px-4 rounded-lg text-sm font-black flex items-center justify-center gap-2 group/btn shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B14]"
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
        <div className="mt-14 bg-white border border-[#E7DFCE] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#9A6B14]/10 border border-[#9A6B14]/30 flex items-center justify-center text-[#9A6B14] shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-[#141414]">
                Não encontrou o concurso dos seus sonhos?
              </h4>
              <p className="text-xs sm:text-sm text-[#5C574E] mt-0.5">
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
              className="relative z-10 w-[85%] max-w-xs h-full bg-[#0A0A0B] border-r border-[#2A2A2E] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#2A2A2E] bg-[#0A0A0B]">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal size={18} className="text-[#F5C518]" />
                  <span className="text-base font-black uppercase tracking-wider text-[#F5F1E8]">
                    Filtros
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Fechar filtros"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#B8B2A7] hover:text-[#F5F1E8] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-grow">
                {renderFilterGroups()}
              </div>

              <div className="p-4 border-t border-[#2A2A2E] bg-[#0A0A0B] flex items-center gap-2.5">
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-4 py-3 rounded-xl border border-[#2A2A2E] text-[#B8B2A7] text-xs font-bold hover:border-[#F5C518]/60 hover:text-[#F5F1E8] cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 bg-[#F5C518] hover:bg-yellow-400 text-[#141414] py-3 px-4 rounded-xl text-xs sm:text-sm font-black transition-colors cursor-pointer"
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
