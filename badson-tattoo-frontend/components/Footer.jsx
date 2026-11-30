import Link from 'next/link';
import { Instagram, MapPin, Heart, ExternalLink } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/portafolio', label: 'Portafolio' },
  { href: '/citas', label: 'Agendar Cita' },
  { href: '/cuidados', label: 'Cuidados' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900">

      {/* ── CTA superior ── */}
      <div className="border-b border-zinc-900 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="font-outfit font-black text-white text-3xl md:text-4xl uppercase tracking-tight mb-4">
            ¿Listo para tu próximo tatuaje?
          </h3>
          <p className="text-zinc-500 mb-8">
            Agenda tu consulta gratuita — sin compromiso.
          </p>
          <Link
            href="/citas"
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-black text-xs tracking-widest uppercase px-10 py-4 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/30 hover:-translate-y-0.5"
          >
            Agendar cita ahora →
          </Link>
        </div>
      </div>

      {/* ── Footer info ── */}
      <div className="py-14 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* Marca */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-outfit font-black text-2xl tracking-tighter text-white">
                BADSON<span className="text-red-700">.TATTOO</span>
              </span>
            </Link>
            <p className="text-zinc-600 text-sm leading-relaxed max-w-xs">
              Arte permanente en la piel. Realismo Negro y Gris y Blackwork desde 2019.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="font-outfit font-bold text-white text-[10px] tracking-widest uppercase mb-4">
              Páginas
            </h4>
            <ul className="space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-outfit font-bold text-white text-[10px] tracking-widest uppercase mb-4">
              Contacto
            </h4>
            <div className="space-y-3">
              <a
                href={STUDIO_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-zinc-600 hover:text-white text-sm transition-colors group"
              >
                <Instagram size={16} />
                <span>{STUDIO_CONFIG.instagramHandle}</span>
                <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <div className="flex items-center gap-3 text-zinc-600 text-sm">
                <MapPin size={16} />
                <span>{STUDIO_CONFIG.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Copyright ── */}
      <div className="border-t border-zinc-900 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-700 text-xs">
            © {year} Badson Tattoo. Todos los derechos reservados.
          </p>
          <p className="text-zinc-800 text-xs flex items-center gap-1">
            Hecho con <Heart size={10} className="text-red-900 fill-red-900" /> por Ing. de Sistemas
          </p>
        </div>
      </div>
    </footer>
  );
}
