import {
  BookOpen,
  Compass,
  FlaskConical,
  Gamepad2,
  ClipboardCheck,
  HelpCircle,
  Target,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';
import type { PageId } from '../types';
import { ResilientImage } from './ResilientImage';
import { sdgItems } from '../data/materiData';

interface DashboardPageProps {
  onNavigate: (page: PageId) => void;
  visitedMateriCount: number;
  completedStemCount: number;
  completedSimCount: number;
  bestGameScore: number | null;
  lastEvalScore: number | null;
}

interface MenuCardItem {
  id: PageId;
  index: string;
  title: string;
  description: string;
  meta: string;
  icon: typeof BookOpen;
  accentClass: string;
}

export function DashboardPage({
  onNavigate,
  visitedMateriCount,
  completedStemCount,
  completedSimCount,
  bestGameScore,
  lastEvalScore,
}: DashboardPageProps) {
  const menuCards: MenuCardItem[] = [
    {
      id: 'petunjuk',
      index: '01',
      title: 'Petunjuk Penggunaan',
      description: 'Panduan singkat langkah belajar agar seluruh fitur interaktif optimal digunakan.',
      meta: 'Panduan Awal',
      icon: HelpCircle,
      accentClass: 'text-sky-700 bg-sky-50',
    },
    {
      id: 'capaian',
      index: '02',
      title: 'Capaian dan Tujuan Pembelajaran',
      description: 'Rumusan kompetensi IPS kelas IX SMP yang terhubung dengan STEM dan SDGs.',
      meta: '7 Tujuan Belajar',
      icon: Target,
      accentClass: 'text-emerald-700 bg-emerald-50',
    },
    {
      id: 'materi',
      index: '03',
      title: 'Materi Pembelajaran',
      description: 'Lima subbab interaktif mulai dari konsep bencana, dampak, mitigasi, STEM, hingga SDGs.',
      meta: `${visitedMateriCount}/5 Subbab Dibuka`,
      icon: BookOpen,
      accentClass: 'text-sky-700 bg-sky-50',
    },
    {
      id: 'stem',
      index: '04',
      title: 'Eksplorasi STEM',
      description: 'Empat laboratorium aktif: Sains, Teknologi Peringatan Dini, Rekayasa Bangunan, dan Matematika Risiko.',
      meta: `${completedStemCount}/4 Aktivitas Selesai`,
      icon: FlaskConical,
      accentClass: 'text-emerald-700 bg-emerald-50',
    },
    {
      id: 'simulasi',
      index: '05',
      title: 'Simulasi Mitigasi Bencana',
      description: 'Latihan keputusan Sebelum, Saat, dan Setelah 5 jenis bencana alam di Indonesia.',
      meta: `${completedSimCount}/5 Bencana Dipelajari`,
      icon: Compass,
      accentClass: 'text-orange-600 bg-orange-50',
    },
    {
      id: 'game',
      index: '06',
      title: 'Game Edukasi',
      description: 'Misi Penyelamatan Pahlawan Mitigasi dengan level Mudah, Sedang, dan Sulit.',
      meta: bestGameScore !== null ? `Skor Terbaik: ${bestGameScore}` : '3 Tingkat Kesulitan',
      icon: Gamepad2,
      accentClass: 'text-orange-600 bg-orange-50',
    },
    {
      id: 'evaluasi',
      index: '07',
      title: 'Evaluasi Pembelajaran',
      description: '15 soal pilihan ganda berbasis IPS, STEM, dan SDGs lengkap dengan pembahasan otomatis.',
      meta: lastEvalScore !== null ? `Nilai Terakhir: ${lastEvalScore}` : '15 Soal Pilihan Ganda',
      icon: ClipboardCheck,
      accentClass: 'text-sky-700 bg-sky-50',
    },
    {
      id: 'profil',
      index: '08',
      title: 'Profil Pengembang',
      description: 'Informasi identitas pengembang media, institusi sekolah, dan keterangan pendukung.',
      meta: 'Identitas Media',
      icon: UserCheck,
      accentClass: 'text-slate-700 bg-slate-100',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Summary Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
              Beranda Belajar · IPS Kelas IX SMP · Pendekatan STEM &amp; SDGs
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug mb-3">
              Mitigasi Bencana untuk Menunjang Sustainable Development Goals (SDGs)
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              Pelajari cara memahami fenomena bencana secara ilmiah, memanfaatkan teknologi
              peringatan dini, merancang solusi rekayasa aman, dan menghitung risiko secara
              matematis untuk membangun masyarakat yang tangguh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Mulai Materi Pembelajaran
            </button>
            <button
              type="button"
              onClick={() => onNavigate('stem')}
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Buka Eksplorasi STEM
            </button>
            <button
              type="button"
              onClick={() => onNavigate('petunjuk')}
              className="px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Petunjuk Penggunaan
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-52 sm:h-64 lg:h-full rounded-xl overflow-hidden border border-slate-200">
            <ResilientImage
              src="/src/assets/images/hero_mitigasi_sdgs_1795901526883.jpg"
              alt="Komunitas sekolah aman bencana dan pesisir hijau"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Progress Strip */}
      <section aria-label="Ringkasan Kemajuan Belajar" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Materi Dipelajari</p>
          <p className="text-2xl font-bold text-sky-800 tabular-nums">
            {visitedMateriCount} <span className="text-sm font-normal text-slate-500">/ 5 Subbab</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Aktivitas STEM</p>
          <p className="text-2xl font-bold text-emerald-700 tabular-nums">
            {completedStemCount} <span className="text-sm font-normal text-slate-500">/ 4 Aktivitas</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Simulasi Bencana</p>
          <p className="text-2xl font-bold text-orange-600 tabular-nums">
            {completedSimCount} <span className="text-sm font-normal text-slate-500">/ 5 Bencana</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Skor Evaluasi Terakhir</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            {lastEvalScore !== null ? `${lastEvalScore}` : '—'}
            {lastEvalScore !== null && (
              <span className="text-sm font-normal text-slate-500"> / 100</span>
            )}
          </p>
        </div>
      </section>

      {/* 8 Navigation Menu Modules */}
      <section aria-labelledby="menu-pembelajaran-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <h2 id="menu-pembelajaran-heading" className="text-xl font-bold text-slate-900">
              Menu Utama Pembelajaran Interaktif
            </h2>
            <p className="text-sm text-slate-600">
              Pilih modul pembelajaran di bawah ini sesuai alur belajar atau kebutuhanmu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {menuCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left bg-white border border-slate-200 hover:border-sky-300 rounded-xl p-5 transition-all hover:shadow-sm flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-sky-700"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`p-2.5 rounded-lg ${card.accentClass}`}>
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-sky-700 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mb-1">
                    {card.index} · {card.meta}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-sky-800 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Contextual SDGs Overview Strip */}
      <section aria-labelledby="sdgs-highlight-heading" className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 id="sdgs-highlight-heading" className="text-lg font-bold text-slate-900">
              Keterkaitan dengan Sustainable Development Goals (SDGs)
            </h2>
            <p className="text-sm text-slate-600">
              Empat tujuan global yang diperkuat melalui literasi dan aksi mitigasi bencana siswa SMP.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
          >
            Pelajari di Subbab E →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sdgItems.map((sdg) => (
            <div
              key={sdg.number}
              className="border border-slate-200 rounded-xl p-4 bg-slate-50/50"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="w-8 h-8 rounded-lg text-white font-bold text-sm flex items-center justify-center shrink-0 tabular-nums"
                  style={{ backgroundColor: sdg.colorHex }}
                >
                  {sdg.number}
                </span>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">
                  {sdg.indonesianTitle}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {sdg.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
