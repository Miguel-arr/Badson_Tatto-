'use client';

import { useState, useEffect, useCallback } from 'react';
import { CATEGORIES } from '@/lib/portfolio-data';

/* ─── Lightbox / Modal ─── */
function Lightbox({ item, onClose }) {
  // Construir lista de medios: cover + fotos adicionales + video al final
  const allImages = [item.src, ...(item.images || [])].filter(Boolean);
  const hasVideo  = !!item.videoUrl;
  const totalSlides = allImages.length + (hasVideo ? 1 : 0);

  const [slide, setSlide] = useState(0);

  const prev = useCallback(() => setSlide((s) => (s - 1 + totalSlides) % totalSlides), [totalSlides]);
  const next = useCallback(() => setSlide((s) => (s + 1) % totalSlides), [totalSlides]);

  /* teclado */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape')     onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onClose]);

  /* bloquear scroll */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const isVideoSlide = hasVideo && slide === totalSlides - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Cerrar ── */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-zinc-400 hover:text-white text-3xl font-light leading-none z-10"
          aria-label="Cerrar"
        >
          ×
        </button>

        {/* ── Slide actual ── */}
        <div className="relative bg-zinc-950 overflow-hidden" style={{ aspectRatio: '4/5', maxHeight: '75vh' }}>
          {isVideoSlide ? (
              <video
                src={item.videoUrl}
                className="w-full h-full object-contain"
                controls
                autoPlay
              />
          ) : (
            <img
              src={allImages[slide]}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          )}

          {/* ── Flechas (solo si hay más de 1 slide) ── */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/60 hover:bg-black/90 text-white text-xl rounded-full transition"
                aria-label="Anterior"
              >
                ‹
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/60 hover:bg-black/90 text-white text-xl rounded-full transition"
                aria-label="Siguiente"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* ── Info ── */}
        <div className="flex items-center justify-between bg-zinc-900 px-4 py-3">
          <div>
            <p className="text-red-500 text-[10px] font-outfit font-black tracking-[0.2em] uppercase">{item.category}</p>
            <p className="text-white text-base font-outfit font-bold">{item.title}</p>
          </div>

          {/* ── Puntos de paginación ── */}
          {totalSlides > 1 && (
            <div className="flex gap-1.5">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === slide ? 'bg-red-600 w-4' : 'bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── Miniaturas ── */}
        {totalSlides > 1 && (
          <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
            {allImages.map((src, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`flex-shrink-0 w-14 h-14 overflow-hidden border-2 transition ${
                  i === slide ? 'border-red-600' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
            {hasVideo && (
              <button
                onClick={() => setSlide(totalSlides - 1)}
                className={`flex-shrink-0 w-14 h-14 overflow-hidden border-2 transition flex items-center justify-center bg-zinc-800 ${
                  slide === totalSlides - 1 ? 'border-red-600' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <span className="text-white text-2xl">▶</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Tarjeta individual ─── */
function PortfolioCard({ item, onClick }) {
  const extraCount = (item.images?.length || 0);
  const hasVideo   = !!item.videoUrl;
  const hasGallery = extraCount > 0 || hasVideo;

  return (
    <div
      className="portfolio-card group aspect-[3/4] bg-zinc-900 cursor-pointer relative"
      onClick={() => onClick(item)}
    >
      {item.src || item.imageUrl ? (
        <img
          src={item.src || item.imageUrl}
          alt={item.title || item.category}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : item.videoUrl ? (
        /* Sin foto de portada pero tiene video → primer frame como miniatura */
        <video
          src={item.videoUrl}
          className="w-full h-full object-cover"
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => { e.target.currentTime = 0.5; }}
        />
      ) : (
        <div className="w-full h-full bg-zinc-900" />
      )}

      {/* ── Icono de galería (esquina superior derecha) ── */}
      {hasGallery && (
        <div className="absolute top-2 right-2 flex gap-1">
          {hasVideo && (
            <span className="bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 font-outfit">
              ▶
            </span>
          )}
          {extraCount > 0 && (
            <span className="bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 font-outfit">
              ⊞ {extraCount + 1}
            </span>
          )}
        </div>
      )}

      <div className="portfolio-overlay">
        <div>
          <p className="text-red-500 text-[10px] font-outfit font-black tracking-[0.2em] uppercase mb-1">
            {item.category}
          </p>
          <p className="text-white text-lg font-outfit font-bold leading-tight">
            {item.title}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Grid principal ─── */
export default function PortfolioGrid({ items = [] }) {
  const [active,   setActive]   = useState('Todos');
  const [selected, setSelected] = useState(null);

  const filtered =
    active === 'Todos' ? items : items.filter((item) => item.category === active);

  return (
    <>
      {/* ── Lightbox ── */}
      {selected && (
        <Lightbox item={selected} onClose={() => setSelected(null)} />
      )}

      {/* ── Filtros ── */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 text-[11px] font-outfit font-black tracking-widest uppercase transition-all duration-200 ${
              active === cat
                ? 'bg-red-700 text-white shadow-lg shadow-red-900/30'
                : 'border border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-600'
            }`}
          >
            {cat}
            {active === cat && (
              <span className="ml-2 text-red-200 font-normal">({filtered.length})</span>
            )}
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((item, i) => (
            <PortfolioCard
              key={item._id || item.id || i}
              item={item}
              onClick={setSelected}
            />
          ))}
        </div>
      ) : (
        <div className="py-32 text-center">
          <p className="text-zinc-600 text-lg font-outfit">
            No hay trabajos en esta categoría aún.
          </p>
          <p className="text-zinc-700 text-sm mt-2">
            Próximamente Badson subirá más trabajos.
          </p>
        </div>
      )}
    </>
  );
}
