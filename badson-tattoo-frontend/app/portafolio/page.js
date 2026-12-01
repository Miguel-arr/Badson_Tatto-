import PortfolioGrid from '@/components/PortfolioGrid';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';
import { client } from '@/sanity/client';
import { portfolioQuery } from '@/sanity/queries';

export const metadata = {
  title: 'Portafolio — Badson Tattoo | Realismo y Blackwork',
  description:
    'Galería completa de trabajos: Realismo Negro y Gris, Blackwork, Retratos, Mangas Completas y más. Tatuaje artístico de alta calidad.',
};

export const dynamic = 'force-dynamic';

export default async function PortafolioPage() {
  // Datos de Sanity en tiempo real. Fallback a mock si el CMS está vacío.
  let items = [];
  try {
    const sanityItems = await client.fetch(portfolioQuery);
    items = sanityItems?.length > 0 ? sanityItems : PORTFOLIO_ITEMS;
  } catch {
    items = PORTFOLIO_ITEMS;
  }

  return (
    <div className="pt-28 pb-24 px-4">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="mb-14">
          <div className="w-14 h-0.5 bg-red-700 mb-6" />
          <h1 className="font-outfit font-black text-white text-5xl md:text-7xl uppercase tracking-tight leading-none mb-3">
            Portafolio
          </h1>
          <p className="text-zinc-500 text-base">
            <span className="text-white">{items.length} trabajos</span> · Blackwork, Realismo y más
          </p>
        </div>

        {/* ── Grid con filtros ── */}
        <PortfolioGrid items={items} />
      </div>
    </div>
  );
}
