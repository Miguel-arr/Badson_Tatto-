'use client';

import { useState } from 'react';
import { CATEGORIES } from '@/lib/portfolio-data';
import { Lightbox, PortfolioCard } from '@/components/PortfolioCard';

/* ─── Grid principal ─── */
export default function PortfolioGrid({ items = [] }) {
  const [active, setActive] = useState('Todos');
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
