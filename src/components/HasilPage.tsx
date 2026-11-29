import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Home,
  BookOpen,
} from 'lucide-react';
import { evaluasiQuestions } from '../data/evaluasiData';
import type { EvaluationResult, PageId } from '../types';

interface HasilPageProps {
  studentName: string;
  answers: Record<number, number>;
  result: EvaluationResult;
  onRetry: () => void;
  onNavigate: (page: PageId) => void;
}

export function HasilPage({
  studentName,
  answers,
  result,
  onRetry,
  onNavigate,
}: HasilPageProps) {
  const displayName = studentName.trim() || 'Peserta Didik Kelas IX SMP';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Score Summary Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-semibold text-emerald-700 mb-1">
              Hasil Evaluasi Pembelajaran · IPS Kelas IX
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {displayName}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Kategori Capaian:{' '}
              <strong className="text-sky-800">{result.categoryLabel}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="p-3 rounded-xl bg-sky-50 text-sky-700">
              <Award className="w-7 h-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-slate-500">Skor Akhir</p>
              <p className="text-3xl font-bold text-slate-900 tabular-nums">
                {result.score}
                <span className="text-base font-normal text-slate-500"> / 100</span>
              </p>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <p className="text-xs text-emerald-800 mb-1">Jawaban Benar</p>
            <p className="text-2xl font-bold text-emerald-900">
              {result.correctCount} Soal
            </p>
          </div>
          <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
            <p className="text-xs text-orange-800 mb-1">Jawaban Salah / Kosong</p>
            <p className="text-2xl font-bold text-orange-900">
              {result.wrongCount} Soal
            </p>
          </div>
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
            <p className="text-xs text-sky-800 mb-1">Persentase Keberhasilan</p>
            <p className="text-2xl font-bold text-sky-900">
              {result.percentage}%
            </p>
          </div>
        </div>

        {/* Motivation Message */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <p className="text-xs font-semibold text-slate-500 mb-1">
            Pesan Motivasi Belajar
          </p>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            {result.motivationMessage}
          </p>
        </div>

        {/* Breakdown & Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              Capaian Per Topik Kompetensi
            </h2>
            <div className="space-y-2.5">
              {result.breakdown.map((b) => (
                <div
                  key={b.category}
                  className="p-3 rounded-xl border border-slate-200 bg-white"
                >
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-800">
                      {b.category}
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {b.correct}/{b.total} ({b.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        b.percentage >= 70 ? 'bg-emerald-600' : 'bg-orange-500'
                      }`}
                      style={{ width: `${b.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              Rekomendasi Materi yang Perlu Dipelajari Kembali
            </h2>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 flex items-start gap-2.5"
                >
                  <BookOpen
                    className="w-4 h-4 text-sky-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Ulangi Evaluasi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Kembali ke Dashboard
          </button>
        </div>
      </section>

      {/* Full Answer Review & Explanations */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Pembahasan dan Umpan Balik Setiap Soal
          </h2>
          <p className="text-sm text-slate-600">
            Periksa kembali jawabanmu beserta penjelasan ilmiah dan kebencanaannya.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {evaluasiQuestions.map((q, idx) => {
            const userChoice = answers[q.id];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div key={q.id} className="py-5 first:pt-2 last:pb-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Soal {idx + 1} · {q.category} · {q.materiRef}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isCorrect ? 'text-emerald-700' : 'text-orange-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        {userChoice === undefined ? 'Tidak Dijawab' : 'Kurang Tepat'}
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-900">{q.question}</p>

                <div className="text-xs sm:text-sm space-y-1">
                  <p className="text-slate-700">
                    <strong>Jawabanmu:</strong>{' '}
                    {userChoice !== undefined
                      ? `${String.fromCharCode(65 + userChoice)}. ${q.options[userChoice]}`
                      : 'Belum dipilih'}
                  </p>
                  {!isCorrect && (
                    <p className="text-emerald-800">
                      <strong>Kunci Jawaban:</strong>{' '}
                      {String.fromCharCode(65 + q.correctIndex)}.{' '}
                      {q.options[q.correctIndex]}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed">
                  <strong>Pembahasan:</strong> {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
