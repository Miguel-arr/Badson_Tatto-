import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/portfolio-data';

export default function Testimonials() {
  return (
    <section className="py-28 px-4">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <div className="inline-block w-14 h-0.5 bg-red-700 mb-6" />
          <h2 className="font-outfit font-black text-white text-4xl md:text-5xl uppercase tracking-tight">
            Lo Que Dicen
          </h2>
          <p className="text-zinc-500 mt-3 text-base">Clientes reales. Arte permanente.</p>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="relative bg-zinc-900 border border-zinc-800 hover:border-red-900/40 p-8 transition-all duration-300 group"
            >
              {/* Comilla decorativa */}
              <span className="absolute top-4 right-6 font-outfit font-black text-7xl text-zinc-800/60 leading-none select-none group-hover:text-red-900/20 transition-colors">
                "
              </span>

              {/* Estrellas */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={13} className="text-red-600 fill-red-600" />
                ))}
              </div>

              {/* Texto */}
              <p className="text-zinc-300 text-base leading-relaxed mb-7 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Autor */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-red-900/30 border border-red-900/50 flex items-center justify-center font-outfit font-bold text-red-400 text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-outfit font-bold text-sm">{t.name}</p>
                  <p className="text-red-700 text-[10px] font-bold tracking-widest uppercase">{t.style}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
