import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { evaluasiQuestions } from '../data/evaluasiData';

interface EvaluasiPageProps {
  studentName: string;
  onChangeStudentName: (name: string) => void;
  answers: Record<number, number>;
  onSelectAnswer: (questionId: number, optionIndex: number) => void;
  onSubmit: () => void;
}

export function EvaluasiPage({
  studentName,
  onChangeStudentName,
  answers,
  onSelectAnswer,
  onSubmit,
}: EvaluasiPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMissingAlert, setShowMissingAlert] = useState(false);

  const q = evaluasiQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const totalCount = evaluasiQuestions.length;
  const isLast = currentIndex === totalCount - 1;

  const handleAttemptSubmit = () => {
    if (answeredCount < totalCount) {
      setShowMissingAlert(true);
      return;
    }
    onSubmit();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Optional Student Name */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">
            Evaluasi Pembelajaran · 15 Soal Pilihan Ganda
          </p>
          <h1 className="text-2xl font-bold text-slate-900">
            Uji Pemahaman Mitigasi Bencana &amp; SDGs
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pilih satu jawaban paling tepat. Kamu dapat berpindah antarsoal dan mengubah jawaban sebelum dikumpulkan.
          </p>
        </div>

        <div className="w-full md:w-64 shrink-0">
          <label
            htmlFor="student-name-input"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Nama Peserta Didik (Opsional)
          </label>
          <input
            id="student-name-input"
            type="text"
            value={studentName}
            onChange={(e) => onChangeStudentName(e.target.value)}
            placeholder="Contoh: Nadia Kelas 9A"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Question & Number Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Active Question */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 border-b border-slate-100 pb-3">
            <span className="font-semibold text-sky-800">
              Soal {currentIndex + 1} dari {totalCount}
            </span>
            <span>{q.category}</span>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
            {q.question}
          </h2>

          <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan soal nomor ${currentIndex + 1}`}>
            {q.options.map((opt, oIdx) => {
              const selected = answers[q.id] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    onSelectAnswer(q.id, oIdx);
                    setShowMissingAlert(false);
                  }}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-colors flex items-start gap-3 ${
                    selected
                      ? 'border-sky-600 bg-sky-50 text-sky-950 font-medium'
                      : 'border-slate-200 bg-white hover:border-sky-300 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      selected
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-sm font-semibold text-slate-700 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Sebelumnya
            </button>

            {!isLast ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(totalCount - 1, i + 1))
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
              >
                Berikutnya
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAttemptSubmit}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Kumpulkan Jawaban
              </button>
            )}
          </div>

          {showMissingAlert && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-sm text-orange-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <span>
                Masih ada{' '}
                <strong className="tabular-nums">
                  {totalCount - answeredCount}
                </strong>{' '}
                soal yang belum dijawab. Lengkapi semua nomor atau tetap kumpulkan sekarang?
              </span>
              <button
                type="button"
                onClick={onSubmit}
                className="px-4 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Tetap Kumpulkan
              </button>
            </div>
          )}
        </section>

        {/* Navigator Grid */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">Navigasi Nomor Soal</span>
            <span className="text-slate-600 tabular-nums">
              {answeredCount}/{totalCount} Terjawab
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {evaluasiQuestions.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[item.id] !== undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ke soal nomor ${idx + 1}${isAnswered ? ' (sudah dijawab)' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-lg text-sm font-semibold border transition-colors tabular-nums ${
                    isCurrent
                      ? 'border-sky-700 bg-sky-700 text-white'
                      : isAnswered
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleAttemptSubmit}
            className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
          >
            Kumpulkan Jawaban ({answeredCount}/{totalCount})
          </button>
        </aside>
      </div>
    </div>
  );
}
