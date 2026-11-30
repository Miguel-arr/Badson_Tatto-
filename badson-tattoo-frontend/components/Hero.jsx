import Link from 'next/link';
import { Calendar, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">

      {/* ── Fondo: imagen + gradientes ── */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=1920"
          alt="Tatuaje artístico de fondo"
          className="w-full h-full object-cover scale-105"
          style={{ filter: 'grayscale(100%) brightness(0.25)' }}
        />
        {/* Degradados para profundidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-zinc-950/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/70 via-transparent to-zinc-950/70" />
        {/* Glow rojo en el fondo */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-red-900/20 blur-3xl rounded-full pointer-events-none" />
      </div>

      {/* ── Contenido central ── */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">

        {/* Año fundación */}
        <p
          className="text-red-600 font-outfit font-semibold tracking-[0.4em] text-xs md:text-sm mb-6 animate-fade-in"
          style={{ animationFillMode: 'both' }}
        >
          EST. 2019 · COLOMBIA
        </p>

        {/* Nombre principal */}
        <h1
          className="font-outfit font-black text-white uppercase leading-none mb-3 animate-fade-in-up"
          style={{
            fontSize: 'clamp(4.5rem, 16vw, 10rem)',
            letterSpacing: '-0.04em',
            animationDelay: '150ms',
            animationFillMode: 'both',
          }}
        >
          BADSON
        </h1>

        {/* Tagline */}
        <p
          className="font-outfit font-black text-white uppercase leading-none mb-8 animate-fade-in-up"
          style={{
            fontSize: 'clamp(1.8rem, 7vw, 4.5rem)',
            letterSpacing: '-0.02em',
            animationDelay: '300ms',
            animationFillMode: 'both',
          }}
        >
          INK YOUR <span className="text-red-600">SOUL</span>
        </p>

        {/* Descripción */}
        <p
          className="text-zinc-400 text-base md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '500ms', animationFillMode: 'both' }}
        >
          Especialista en{' '}
          <span className="text-zinc-200 font-medium">Realismo Negro y Gris</span> y{' '}
          <span className="text-zinc-200 font-medium">Blackwork</span>.{' '}
          Transformando ideas en arte permanente en la piel desde 2019.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: '700ms', animationFillMode: 'both' }}
        >
          <Link
            href="/citas"
            className="group inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-black px-10 py-4 text-sm tracking-widest transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/40 hover:-translate-y-0.5"
          >
            <Calendar size={16} />
            AGENDAR CITA
          </Link>
          <Link
            href="/portafolio"
            className="inline-flex items-center justify-center border border-white/20 hover:border-white/50 text-white font-outfit font-bold px-10 py-4 text-sm tracking-widest transition-all duration-300 hover:bg-white/5 hover:-translate-y-0.5"
          >
            VER TRABAJOS
          </Link>
        </div>
      </div>

      {/* ── Indicador de scroll ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600 animate-fade-in" style={{ animationDelay: '1200ms', animationFillMode: 'both' }}>
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
