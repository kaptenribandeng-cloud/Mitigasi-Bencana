import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types';

interface TopNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const primaryNavItems: { id: PageId; label: string }[] = [
  { id: 'dashboard', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'stem', label: 'Eksplorasi STEM' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'game', label: 'Game Edukasi' },
];

const allMenuItems: { id: PageId; label: string }[] = [
  { id: 'dashboard', label: 'Beranda' },
  { id: 'petunjuk', label: 'Petunjuk Penggunaan' },
  { id: 'capaian', label: 'Capaian dan Tujuan' },
  { id: 'materi', label: 'Materi Pembelajaran' },
  { id: 'stem', label: 'Eksplorasi STEM' },
  { id: 'simulasi', label: 'Simulasi Mitigasi' },
  { id: 'game', label: 'Game Edukasi' },
  { id: 'evaluasi', label: 'Evaluasi' },
  { id: 'profil', label: 'Profil Pengembang' },
];

export function TopNav({ currentPage, onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="text-base sm:text-lg font-bold tracking-tight text-sky-800 hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          Mitigasi SDGs IX
        </button>

        {/* Zone 2: 5 Concise Single-line Nav Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-6"
        >
          {primaryNavItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                  active
                    ? 'text-sky-700 border-sky-700'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('evaluasi')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
              currentPage === 'evaluasi' || currentPage === 'hasil'
                ? 'bg-orange-700 text-white'
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
          >
            Evaluasi
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu Navigasi Seluler"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
        >
          {allMenuItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap truncate ${
                  active
                    ? 'bg-sky-50 text-sky-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
