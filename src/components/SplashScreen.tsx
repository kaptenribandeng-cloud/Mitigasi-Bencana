import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface SplashScreenProps {
  onStart: () => void;
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-emerald-50/50 flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-4 animate-splash-up">
          <p className="text-sm font-semibold text-sky-700 tracking-wide mb-3">
            Ilmu Pengetahuan Sosial (IPS) · Kelas IX SMP/MTs · Pendekatan STEM
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-tight mb-5">
            Mitigasi Bencana untuk Menunjang Sustainable Development Goals (SDGs)
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 max-w-xl">
            Media pembelajaran digital interaktif yang memadukan Sains, Teknologi,
            Rekayasa, dan Matematika untuk membentuk peserta didik yang tangguh
            bencana serta peduli terhadap pembangunan berkelanjutan.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-slate-200 mb-8 text-sm">
            <div>
              <p className="font-semibold text-sky-800">5 Subbab</p>
              <p className="text-slate-500 text-xs">Materi Lengkap</p>
            </div>
            <div>
              <p className="font-semibold text-emerald-700">4 Aktivitas</p>
              <p className="text-slate-500 text-xs">Eksplorasi STEM</p>
            </div>
            <div>
              <p className="font-semibold text-orange-600">5 Bencana</p>
              <p className="text-slate-500 text-xs">Simulasi Nyata</p>
            </div>
            <div>
              <p className="font-semibold text-slate-800">15 Soal</p>
              <p className="text-slate-500 text-xs">Evaluasi Otomatis</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              MULAI BELAJAR
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex animate-splash-up-delay">
          <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
            <ResilientImage
              src="/src/assets/images/hero_mitigasi_sdgs_1795901526883.jpg"
              alt="Ilustrasi sekolah aman bencana, pesisir mangrove, menara peringatan dini, dan jalur evakuasi menuju pembangunan berkelanjutan"
              fallbackTitle="Mitigasi Bencana dan Pembangunan Berkelanjutan"
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
            />
            <div className="px-5 py-3.5 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Tema: Kesiapsiagaan &amp; SDGs 4, 9, 11, 13</span>
              <span className="font-medium text-emerald-700">Kurikulum IPS SMP</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
