import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function PortfolioSection({ items = [] }) {
  const display = items.slice(0, 6);

  return (
    <section className="py-28 px-4 bg-zinc-900/20 border-y border-zinc-800/40">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="w-14 h-0.5 bg-red-700 mb-6" />
            <h2 className="font-outfit font-black text-white text-4xl md:text-5xl uppercase tracking-tight leading-none">
              Últimos Trabajos
            </h2>
            <p className="text-zinc-500 mt-3 text-base">
              Realismo · Blackwork · Retratos · Mangas
            </p>
          </div>
          <Link
            href="/portafolio"
            className="group flex items-center gap-2 text-zinc-500 hover:text-white text-xs font-outfit font-bold tracking-widest uppercase transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            Ver todo el portafolio
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {display.map((item, i) => (
            <div
              key={item._id || item.id || i}
              className="portfolio-card group aspect-[3/4] bg-zinc-900 cursor-pointer"
            >
              <img
                src={item.src || item.imageUrl}
                alt={item.title || item.category}
                loading={i < 3 ? 'eager' : 'lazy'}
              />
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
          ))}
        </div>

        {/* ── Ver más ── */}
        <div className="text-center mt-12">
          <Link
            href="/portafolio"
            className="group inline-flex items-center gap-3 border border-zinc-800 hover:border-red-800 text-zinc-400 hover:text-white font-outfit font-bold text-xs tracking-widest uppercase px-10 py-4 transition-all duration-300"
          >
            Ver galería completa
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
