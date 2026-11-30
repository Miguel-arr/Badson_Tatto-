import QuoteForm from '@/components/QuoteForm';
import { Instagram, MessageCircle, Clock } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

export const metadata = {
  title: 'Agendar Cita — Badson Tattoo',
  description:
    'Cotiza tu tatuaje de Realismo, Blackwork o Manga Completa con Badson. Consulta gratuita, respuesta rápida.',
};

export default function CitasPage() {
  return (
    <div className="pt-28 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* ── Columna izquierda (2/5): info ── */}
          <div className="lg:col-span-2">
            <div className="w-14 h-0.5 bg-red-700 mb-6" />
            <h1 className="font-outfit font-black text-white text-5xl md:text-6xl uppercase tracking-tight leading-none mb-6">
              Agenda tu Cita
            </h1>
            <p className="text-zinc-400 text-base leading-relaxed mb-8">
              Llena el formulario con los detalles de tu idea. Badson revisará tu solicitud
              y te contactará por WhatsApp para definir fecha, precio y detalles.
            </p>

            {/* Tiempo de respuesta */}
            <div className="flex items-center gap-3 mb-10 p-4 bg-zinc-900/50 border border-zinc-800">
              <Clock size={18} className="text-red-500 flex-shrink-0" />
              <div>
                <p className="text-white text-sm font-medium">Tiempo de respuesta</p>
                <p className="text-zinc-500 text-xs">Menos de 24 horas en días hábiles</p>
              </div>
            </div>

            {/* Contacto directo */}
            <h3 className="text-zinc-600 text-[10px] font-outfit font-bold tracking-widest uppercase mb-4">
              O escríbenos directamente:
            </h3>

            <div className="space-y-3">
              <a
                href={`https://wa.me/${STUDIO_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-green-800/60 transition-colors group"
              >
                <div className="w-10 h-10 bg-green-900/20 border border-green-900/30 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} className="text-green-500" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">WhatsApp directo</p>
                  <p className="text-zinc-600 text-xs">Respuesta en menos de 24h</p>
                </div>
              </a>

              <a
                href={STUDIO_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-purple-800/60 transition-colors group"
              >
                <div className="w-10 h-10 bg-purple-900/20 border border-purple-900/30 flex items-center justify-center flex-shrink-0">
                  <Instagram size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Instagram DM</p>
                  <p className="text-zinc-600 text-xs">{STUDIO_CONFIG.instagramHandle}</p>
                </div>
              </a>
            </div>
          </div>

          {/* ── Columna derecha (3/5): formulario ── */}
          <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 p-8 md:p-10">
            <h2 className="font-outfit font-bold text-white text-xl mb-1">
              Formulario de cotización
            </h2>
            <p className="text-zinc-600 text-sm mb-8">
              * Campos obligatorios
            </p>
            <QuoteForm />
          </div>

        </div>
      </div>
    </div>
  );
}
