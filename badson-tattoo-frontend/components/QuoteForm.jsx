'use client';

import { useState } from 'react';
import { Send, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

const STYLES = ['Realismo', 'Blackwork', 'Retratos', 'Manga Completa', 'Japonés', 'Letras', 'Otro'];

const EMPTY = { name: '', phone: '', style: '', size: '', placement: '', idea: '' };

export default function QuoteForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /* Abre WhatsApp con el formulario pre-llenado */
  const buildWhatsApp = () => {
    const msg =
      `Hola Badson! 👋 Me interesa cotizar un tatuaje:\n\n` +
      `*Nombre:* ${form.name}\n` +
      `*WhatsApp:* ${form.phone}\n` +
      `*Estilo:* ${form.style || 'Por definir'}\n` +
      `*Tamaño:* ${form.size || 'Por definir'}\n` +
      `*Zona:* ${form.placement || 'Por definir'}\n` +
      `*Idea:* ${form.idea}\n\n` +
      `Enviado desde badsontattoo.com ✉️`;
    return `https://wa.me/${STUDIO_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const openWhatsApp = () => window.open(buildWhatsApp(), '_blank');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      const res = await fetch(`${backendUrl}/api/quote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  /* ── Pantalla de éxito ── */
  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-green-900/20 border border-green-800 flex items-center justify-center mb-6">
          <CheckCircle size={36} className="text-green-500" />
        </div>
        <h3 className="font-outfit font-black text-white text-2xl mb-3">¡Solicitud Enviada!</h3>
        <p className="text-zinc-400 mb-2 max-w-xs leading-relaxed">
          Badson revisará tu idea y te contactará pronto al número que dejaste.
        </p>
        <p className="text-zinc-600 text-sm mb-8">¿Quieres hablar de inmediato?</p>
        <button
          onClick={openWhatsApp}
          className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-outfit font-bold text-xs tracking-widest uppercase px-8 py-4 transition-colors"
        >
          <MessageCircle size={16} />
          Abrir WhatsApp
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Nombre + WhatsApp */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
            Nombre completo *
          </label>
          <input
            type="text" name="name" required
            value={form.name} onChange={handleChange}
            placeholder="Tu nombre"
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white placeholder-zinc-700 px-4 py-3 outline-none transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
            WhatsApp *
          </label>
          <input
            type="tel" name="phone" required
            value={form.phone} onChange={handleChange}
            placeholder="+57 300 000 0000"
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white placeholder-zinc-700 px-4 py-3 outline-none transition-colors text-sm"
          />
        </div>
      </div>

      {/* Estilo + Tamaño */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
            Estilo deseado *
          </label>
          <select
            name="style" required
            value={form.style} onChange={handleChange}
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white px-4 py-3 outline-none transition-colors appearance-none text-sm cursor-pointer"
          >
            <option value="">Selecciona un estilo</option>
            {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
            Tamaño aprox.
          </label>
          <input
            type="text" name="size"
            value={form.size} onChange={handleChange}
            placeholder="Ej: 15 × 20 cm"
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white placeholder-zinc-700 px-4 py-3 outline-none transition-colors text-sm"
          />
        </div>
      </div>

      {/* Zona */}
      <div>
        <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
          Zona del cuerpo
        </label>
        <input
          type="text" name="placement"
          value={form.placement} onChange={handleChange}
          placeholder="Ej: Antebrazo interno derecho"
          className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white placeholder-zinc-700 px-4 py-3 outline-none transition-colors text-sm"
        />
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-[11px] font-outfit font-bold tracking-widest text-zinc-500 uppercase mb-2">
          Describe tu idea *
        </label>
        <textarea
          name="idea" required rows={5}
          value={form.idea} onChange={handleChange}
          placeholder="¿Qué te quieres tatuar? ¿Estilo, referencias, colores? Entre más detalles, mejor..."
          className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-700 text-white placeholder-zinc-700 px-4 py-3 outline-none transition-colors resize-none text-sm leading-relaxed"
        />
      </div>

      {/* Error */}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-400 text-sm bg-red-950/30 border border-red-900/40 px-4 py-3">
          <AlertCircle size={16} />
          <span>Hubo un error al enviar. Usa WhatsApp para contactarnos directamente.</span>
        </div>
      )}

      {/* Acciones */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-outfit font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/30"
        >
          <Send size={14} />
          {status === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
        </button>

        <button
          type="button"
          onClick={openWhatsApp}
          className="inline-flex items-center justify-center gap-2 border border-green-800 hover:bg-green-900/20 text-green-500 hover:text-green-400 font-outfit font-bold text-xs tracking-widest uppercase px-6 py-4 transition-all duration-200"
        >
          <MessageCircle size={14} />
          WhatsApp
        </button>
      </div>

      <p className="text-zinc-700 text-xs text-center">
        Al enviar aceptas que Badson te contacte por WhatsApp.
      </p>
    </form>
  );
}
