import { ArrowLeft, BookOpen, FlaskConical, Compass, Gamepad2, ClipboardCheck } from 'lucide-react';
import type { PageId } from '../types';

interface PetunjukPageProps {
  onNavigate: (page: PageId) => void;
}

const steps = [
  {
    step: 'Langkah 1',
    title: 'Pahami Capaian dan Tujuan Pembelajaran',
    icon: BookOpen,
    detail:
      'Buka menu Capaian dan Tujuan Pembelajaran terlebih dahulu agar kamu mengetahui kompetensi yang akan dicapai pada topik Mitigasi Bencana dan SDGs.',
  },
  {
    step: 'Langkah 2',
    title: 'Pelajari 5 Subbab Materi Pembelajaran',
    icon: BookOpen,
    detail:
      'Baca Subbab A sampai E secara berurutan menggunakan tombol Materi Sebelumnya dan Materi Berikutnya. Jawab pertanyaan refleksi di akhir setiap subbab.',
  },
  {
    step: 'Langkah 3',
    title: 'Lakukan Eksplorasi STEM (4 Aktivitas)',
    icon: FlaskConical,
    detail:
      'Uji kemampuan Sains, mencocokkan Teknologi peringatan dini, merancang bangunan/drainase di lab Rekayasa, dan menghitung risiko bencana pada aktivitas Matematika.',
  },
  {
    step: 'Langkah 4',
    title: 'Berlatih di Simulasi Mitigasi & Game Edukasi',
    icon: Compass,
    detail:
      'Pilih lima skenario bencana (sebelum, saat, setelah) untuk melatih pengambilan keputusan aman, lalu selesaikan Misi Penyelamatan pada tiga tingkat kesulitan.',
  },
  {
    step: 'Langkah 5',
    title: 'Kerjakan Evaluasi dan Tinjau Hasil Belajar',
    icon: ClipboardCheck,
    detail:
      'Selesaikan 15 soal pilihan ganda. Kamu bisa meninjau kembali jawaban sebelum dikumpulkan dan mempelajari pembahasan serta rekomendasi materi di halaman Hasil Belajar.',
  },
];

export function PetunjukPage({ onNavigate }: PetunjukPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">
            Panduan Siswa · IPS Kelas IX SMP
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Petunjuk Penggunaan Media Pembelajaran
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

      <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="p-5 sm:p-6 flex items-start gap-4">
              <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 shrink-0 mt-0.5">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 mb-0.5">
                  {item.step}
                </p>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Gamepad2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-emerald-950">
              Tips Belajar Efektif
            </p>
            <p className="text-sm text-emerald-900">
              Semua data simulasi yang ditampilkan pada menu Eksplorasi Matematika adalah data latihan pembelajaran untuk melatih analisis, bukan data resmi kejadian bencana.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('capaian')}
          className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Lihat Capaian Belajar →
        </button>
      </div>
    </div>
  );
}
