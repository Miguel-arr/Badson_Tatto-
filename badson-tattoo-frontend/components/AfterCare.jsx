import { ShieldCheck, Clock, Sun, Droplets, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { STUDIO_CONFIG } from '@/lib/config';

const PHASES = [
  {
    icon: ShieldCheck,
    label: 'Fase 1',
    title: 'Primeras 24–48 Horas',
    accent: 'border-red-700',
    iconColor: 'text-red-500',
    steps: [
      'Deja el parche protector (Saniderm/Tegaderm) puesto durante 24–48 h.',
      'No lo mojes ni expongas a sol o golpes en este período.',
      'Un poco de sangre o fluido amarillento bajo el parche es completamente normal.',
    ],
  },
  {
    icon: Droplets,
    label: 'Fase 2',
    title: 'Días 2 al 5 — Limpieza activa',
    accent: 'border-blue-600',
    iconColor: 'text-blue-400',
    steps: [
      'Retira el parche con agua tibia, nunca lo arranques en seco.',
      'Lava con agua tibia y jabón neutro sin fragancia (2–3 veces al día).',
      'Seca con toallas de papel, dando toques suaves. Nunca frotes.',
      'Aplica una capa finísima de crema sin perfume (Aquaphor, Lubriderm).',
    ],
  },
  {
    icon: Clock,
    label: 'Fase 3',
    title: 'Semanas 1–2 — Cicatrización',
    accent: 'border-yellow-600',
    iconColor: 'text-yellow-500',
    steps: [
      'Hidrata 2–3 veces al día con crema sin fragancia, en capa muy fina.',
      'El tatuaje pelará: es normal. NO arranques ni rasques las costras.',
      'Evita piscinas, mar, jacuzzi y baños de tina (solo ducha).',
      'El picor es normal, golpea suavemente con la palma para aliviarlo.',
    ],
  },
  {
    icon: Sun,
    label: 'Fase 4',
    title: 'Mes 1 en adelante',
    accent: 'border-orange-600',
    iconColor: 'text-orange-400',
    steps: [
      'Aplica protector solar SPF 50+ cada vez que expongas el tatuaje al sol.',
      'El sol decolora permanentemente los pigmentos del tatuaje.',
      'Mantén la piel bien hidratada todos los días.',
      'Si ves algo raro, escríbele a Badson antes de ir a otro tatuador.',
    ],
  },
];

const DONTS = [
  'Sumergir en piscina, mar o jacuzzi durante las primeras 3 semanas',
  'Rascar, frotar o arrancar las costras',
  'Exponer al sol sin protector factor 50+',
  'Usar ropa muy ajustada que roce el tatuaje recién hecho',
  'Aplicar alcohol, agua oxigenada o productos con perfume',
  'Ir al gimnasio con ejercicio intenso los primeros 3–4 días',
];

export default function AfterCare() {
  return (
    <div className="py-28 px-4">
      <div className="max-w-4xl mx-auto">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <div className="inline-block w-14 h-0.5 bg-red-700 mb-6" />
          <h1 className="font-outfit font-black text-white text-5xl md:text-6xl uppercase tracking-tight mb-4">
            Cuidado del Tatuaje
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            Seguir estas instrucciones garantiza que tu tatuaje sane perfectamente
            y conserve cada detalle por años.
          </p>
        </div>

        {/* ── Fases ── */}
        <div className="space-y-4 mb-14">
          {PHASES.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <div
                key={i}
                className={`bg-zinc-900 border-l-4 ${phase.accent} border-t border-r border-b border-zinc-800 p-7 hover:bg-zinc-900/80 transition-colors`}
              >
                <div className="flex items-start gap-5">
                  <div className={`${phase.iconColor} flex-shrink-0 mt-0.5`}>
                    <Icon size={26} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-zinc-600 text-[10px] font-outfit font-black tracking-[0.2em] uppercase">
                        {phase.label}
                      </span>
                      <h3 className="font-outfit font-bold text-white text-lg">{phase.title}</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {phase.steps.map((step, j) => (
                        <li key={j} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                          <CheckCircle2 size={15} className="text-green-600 mt-0.5 flex-shrink-0" />
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Prohibiciones ── */}
        <div className="bg-red-950/20 border border-red-900/40 p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle size={22} className="text-red-500 flex-shrink-0" />
            <h3 className="font-outfit font-bold text-white text-lg uppercase tracking-wide">
              Absolutamente prohibido
            </h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DONTS.map((d, i) => (
              <li key={i} className="flex gap-3 text-zinc-400 text-sm">
                <span className="text-red-600 font-bold mt-0.5 flex-shrink-0">✕</span>
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* ── CTA ── */}
        <div className="text-center bg-zinc-900 border border-zinc-800 p-10">
          <p className="text-zinc-500 text-sm mb-2">¿Tienes dudas sobre tu tatuaje?</p>
          <p className="font-outfit font-bold text-white text-xl mb-6">
            Badson responde directamente por Instagram o WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={STUDIO_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-bold text-xs tracking-widest uppercase px-8 py-4 transition-colors"
            >
              Ir al Instagram
            </a>
            <Link
              href="/citas"
              className="inline-flex items-center justify-center border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-outfit font-bold text-xs tracking-widest uppercase px-8 py-4 transition-colors"
            >
              Agendar cita
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
