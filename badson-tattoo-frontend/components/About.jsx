import { BadgeCheck, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

export default function About() {
  return (
    <section id="about" className="py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Columna izquierda: imagen artística ── */}
          <div className="relative order-2 lg:order-1">
            {/* Marco decorativo rojo */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-red-700 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-red-700 pointer-events-none" />

            <div className="aspect-[4/5] overflow-hidden bg-zinc-900">
              <img
                src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800"
                alt="Trabajo de Badson Tattoo - Realismo"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Badge flotante */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-right-6 bg-zinc-950 border border-zinc-800 px-5 py-3 flex items-center gap-3 shadow-2xl whitespace-nowrap">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              <span className="text-white text-xs font-outfit font-bold tracking-widest uppercase">
                Disponible para citas
              </span>
            </div>
          </div>

          {/* ── Columna derecha: texto ── */}
          <div className="order-1 lg:order-2">
            <div className="w-14 h-0.5 bg-red-700 mb-6" />
            <h2 className="font-outfit font-black text-white text-4xl md:text-5xl uppercase tracking-tight leading-none mb-4">
              El Artista
            </h2>

            {/* Verificado de Instagram */}
            <div className="flex items-center gap-2 mb-8">
              <span className="text-zinc-400 text-sm font-medium">{STUDIO_CONFIG.instagramHandle}</span>
              <BadgeCheck size={18} className="text-blue-400 fill-blue-400" />
              <span className="text-zinc-600 text-xs bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full">
                Verificado
              </span>
            </div>

            <p className="text-zinc-400 text-lg leading-relaxed mb-5">
              Con más de <span className="text-white font-semibold">7 años de experiencia</span>, Badson
              domina el Realismo Negro y Gris con una precisión que pocos artistas alcanzan: retratos
              hiperrealistas, figuras religiosas y mangas completas con narrativa visual propia.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10">
              Cada pieza es diseñada <span className="text-white font-semibold">exclusivamente para ti</span>.
              No hay diseños repetidos. Tu historia, tu piel, su arte.
            </p>

            {/* Enlace Instagram */}
            <a
              href={STUDIO_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-500 font-outfit font-bold text-sm tracking-widest uppercase transition-colors group"
            >
              Ver en Instagram
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Grid de stats */}
            <div className="grid grid-cols-2 gap-3 mt-12">
              {STUDIO_CONFIG.stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-zinc-900 border border-zinc-800 hover:border-red-900/50 p-6 text-center transition-all duration-300 group cursor-default"
                >
                  <div className="font-outfit font-black text-4xl text-white mb-1 group-hover:text-red-500 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-zinc-500 text-xs tracking-widest uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
