import Hero from '@/components/Hero';
import About from '@/components/About';
import PortfolioSection from '@/components/PortfolioSection';
import Testimonials from '@/components/Testimonials';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';
import { client } from '@/sanity/client';
import { featuredPortfolioQuery } from '@/sanity/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Intenta traer datos reales de Sanity.
  // Si el artista aún no ha subido fotos, usa los datos de ejemplo.
  let items = [];
  try {
    const sanityItems = await client.fetch(featuredPortfolioQuery);
    items = sanityItems?.length > 0 ? sanityItems : PORTFOLIO_ITEMS;
  } catch {
    // Sanity no disponible o dataset vacío — usamos mock
    items = PORTFOLIO_ITEMS;
  }

  return (
    <>
      <Hero />
      <About />
      <PortfolioSection items={items} />
      <Testimonials />

      {/* ── CTA final ── */}
      <section className="py-28 px-4 bg-red-950/10 border-y border-red-900/20 relative overflow-hidden">
        {/* Glow decorativo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-48 bg-red-900/10 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-block w-14 h-0.5 bg-red-700 mb-8" />
          <h2 className="font-outfit font-black text-white text-4xl md:text-6xl uppercase tracking-tight leading-none mb-6">
            ¿Listo para tu próximo tatuaje?
          </h2>
          <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Cada pieza es única y diseñada exclusivamente para ti. Agenda tu consulta gratuita
            y hablemos de tu idea.
          </p>
          <a
            href="/citas"
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-black text-sm tracking-widest uppercase px-14 py-5 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/40 hover:-translate-y-1"
          >
            AGENDAR MI CITA →
          </a>
        </div>
      </section>
    </>
  );
}
