import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { PageId } from '../types';

interface CapaianPageProps {
  onNavigate: (page: PageId) => void;
}

const learningObjectives = [
  'Memahami pengertian, jenis-jenis, penyebab, dan karakteristik bencana alam di Indonesia.',
  'Mengidentifikasi potensi risiko bencana alam yang ada di lingkungan tempat tinggal dan sekolah.',
  'Menganalisis dampak bencana alam terhadap kehidupan sosial, ekonomi, lingkungan, dan pembangunan masyarakat.',
  'Memahami konsep mitigasi struktural dan nonstruktural pada tahap sebelum, saat, dan setelah bencana.',
  'Menggunakan pengetahuan Science, Technology, Engineering, dan Mathematics (STEM) untuk mengidentifikasi dan merancang solusi mitigasi bencana.',
  'Menganalisis keterkaitan mitigasi bencana dengan Sustainable Development Goals (SDG 4, SDG 9, SDG 11, dan SDG 13).',
  'Mengembangkan sikap kritis, kreatif, kolaboratif, tangguh menghadapi bencana, dan peduli terhadap kelestarian lingkungan.',
];

const stemAlignment = [
  {
    letter: 'S',
    name: 'Science (Sains)',
    color: 'bg-sky-700',
    desc: 'Menjelaskan proses geologis (gempa, gunung api, tsunami) dan hidrometeorologis (banjir, longsor) berdasarkan konsep ilmiah.',
  },
  {
    letter: 'T',
    name: 'Technology (Teknologi)',
    color: 'bg-emerald-700',
    desc: 'Mengenali seismograf, sensor ketinggian air, buoy tsunami, peta digital SIG, dan sistem peringatan dini.',
  },
  {
    letter: 'E',
    name: 'Engineering (Rekayasa)',
    color: 'bg-orange-600',
    desc: 'Merancang bangunan tahan gempa, sistem drainase berkelanjutan, serta jalur evakuasi yang aman.',
  },
  {
    letter: 'M',
    name: 'Mathematics (Matematika)',
    color: 'bg-slate-800',
    desc: 'Menghitung indeks risiko bencana, persentase kerusakan, waktu tempuh evakuasi, dan kebutuhan logistik.',
  },
];

export function CapaianPage({ onNavigate }: CapaianPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            Kurikulum IPS SMP/MTs · Kelas IX
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Capaian dan Tujuan Pembelajaran
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Beranda
        </button>
      </div>

      {/* Capaian Pembelajaran Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-sky-900 mb-2">
          Capaian Pembelajaran (Fase D – IPS Kelas IX)
        </h2>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          Peserta didik mampu memahami hubungan antara kondisi geografis dan
          geologis Indonesia dengan potensi bencana alam, menganalisis dampaknya
          terhadap aktivitas sosial ekonomi masyarakat, serta merumuskan upaya
          mitigasi bencana berbasis pengetahuan lintas disiplin (STEM) guna
          mendukung pencapaian Tujuan Pembangunan Berkelanjutan (Sustainable
          Development Goals / SDGs) secara bertanggung jawab.
        </p>
      </section>

      {/* 7 Tujuan Pembelajaran */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Tujuan Pembelajaran
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {learningObjectives.map((obj, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
            >
              <CheckCircle2
                className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900 tabular-nums mr-1">
                  {idx + 1}.
                </span>
                {obj}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Integrasi STEM */}
      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Pilar Pendekatan STEM dalam Pembelajaran Ini
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stemAlignment.map((item) => (
            <div
              key={item.letter}
              className="bg-white border border-slate-200 rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`w-9 h-9 rounded-lg ${item.color} text-white font-bold text-base flex items-center justify-center shrink-0`}
                >
                  {item.letter}
                </span>
                <h3 className="text-sm font-bold text-slate-900">
                  {item.name}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('materi')}
          className="px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
        >
          Lanjut ke Materi Pembelajaran →
        </button>
      </div>
    </div>
  );
}
