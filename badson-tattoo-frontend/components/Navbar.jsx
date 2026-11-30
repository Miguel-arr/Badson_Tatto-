'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram, Calendar } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portafolio', label: 'Portafolio' },
  { href: '/citas', label: 'Citas' },
  { href: '/cuidados', label: 'Cuidados' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cierra el menú al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || menuOpen
          ? 'bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/60 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <span className="font-outfit font-black text-2xl tracking-tighter text-white transition-opacity group-hover:opacity-80">
              BADSON<span className="text-red-700">.TATTOO</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-all duration-200 relative group ${
                  pathname === link.href
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-red-700 transition-all duration-300 ${
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={STUDIO_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Badson Tattoo"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Instagram size={20} />
            </a>
            <Link
              href="/citas"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-bold text-xs tracking-widest px-5 py-2.5 transition-all duration-200 hover:shadow-lg hover:shadow-red-900/30"
            >
              <Calendar size={14} />
              AGENDAR CITA
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
            className="md:hidden text-zinc-400 hover:text-white p-2 transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-1 border-t border-zinc-800/50">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-3 text-base font-medium rounded transition-colors ${
                pathname === link.href
                  ? 'text-white bg-zinc-800/60 border-l-2 border-red-700 pl-3'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/30'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-4 pb-2">
            <a
              href={STUDIO_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Instagram size={20} />
            </a>
            <Link
              href="/citas"
              className="flex-1 flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-outfit font-bold text-xs tracking-widest py-3 transition-colors"
            >
              <Calendar size={14} />
              AGENDAR CITA
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
