import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Sparkles,
  MessageSquare,
  GraduationCap,
  Building2,
  Landmark,
  TreePine,
} from 'lucide-react';
import { materiSections, sdgItems } from '../data/materiData';
import type { PageId } from '../types';
import { ResilientImage } from './ResilientImage';

interface MateriPageProps {
  activeSubbabIndex: number;
  onChangeSubbab: (index: number) => void;
  onNavigate: (page: PageId) => void;
}

function SdgIcon({ number }: { number: number }) {
  if (number === 4) return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
  if (number === 9) return <Building2 className="w-5 h-5" aria-hidden="true" />;
  if (number === 11) return <Landmark className="w-5 h-5" aria-hidden="true" />;
  return <TreePine className="w-5 h-5" aria-hidden="true" />;
}

export function MateriPage({
  activeSubbabIndex,
  onChangeSubbab,
  onNavigate,
}: MateriPageProps) {
  const [reflectionAnswers, setReflectionAnswers] = useState<Record<string, string>>({});
  const [revealedGuides, setRevealedGuides] = useState<Record<string, boolean>>({});

  const section = materiSections[activeSubbabIndex] ?? materiSections[0];
  const hasPrev = activeSubbabIndex > 0;
  const hasNext = activeSubbabIndex < materiSections.length - 1;

  const toggleGuide = (id: string) => {
    setRevealedGuides((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Subbab Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">
            Materi Pembelajaran IPS Kelas IX · {section.code} dari 5
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {section.title}
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Pilih Subbab Materi"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 overflow-x-auto max-w-full"
        >
          {materiSections.map((item, idx) => {
            const active = idx === activeSubbabIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeSubbab(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-sky-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-slate-200">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-sm font-medium text-emerald-700 mb-2">
              {section.subtitle}
            </p>
            <div className="space-y-5 mt-2">
              {section.keyConcepts.map((concept) => (
                <div key={concept.heading}>
                  <h2 className="text-base font-bold text-slate-900 mb-2">
                    {concept.heading}
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                    {concept.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col justify-between">
            <ResilientImage
              src={section.image}
              alt={section.imageAlt}
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
            />
            <p className="px-5 py-3 text-xs text-slate-600 bg-white border-t border-slate-200">
              {section.imageCaption}
            </p>
          </div>
        </div>

        {/* Dedicated SDGs Cards for Subbab E */}
        {section.id === 'E' && (
          <div className="p-6 sm:p-8 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900 mb-1">
              Empat Tujuan SDGs yang Terkait dengan Mitigasi Bencana
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Perhatikan peran setiap SDG, contoh penerapannya di Indonesia, dan aksi nyata siswa SMP.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sdgItems.map((sdg) => (
                <div
                  key={sdg.number}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-10 h-10 rounded-lg text-white flex items-center justify-center shrink-0"
                      style={{ backgroundColor: sdg.colorHex }}
                    >
                      <SdgIcon number={sdg.number} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        SDG {sdg.number} · {sdg.title}
                      </p>
                      <h3 className="text-base font-bold text-slate-900">
                        {sdg.indonesianTitle}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {sdg.explanation}
                  </p>
                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-900">
                        Hubungan Mitigasi:{' '}
                      </span>
                      {sdg.mitigationLink}
                    </p>
                    <p>
                      <span className="font-semibold text-emerald-800">
                        Contoh Aksi Siswa:{' '}
                      </span>
                      {sdg.studentAction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contoh Nyata & Fakta Menarik */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-slate-200">
          <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-5">
            <div className="flex items-center gap-2 text-sky-800 font-bold text-sm mb-2">
              <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3>{section.realExample.title}</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {section.realExample.description}
            </p>
          </div>

          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-5">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3>Fakta Menarik</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {section.funFact}
            </p>
          </div>
        </div>

        {/* Pertanyaan Refleksi Interaktif */}
        <div className="p-6 sm:p-8 bg-slate-50/60">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-2">
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h3>Pertanyaan Refleksi</h3>
          </div>
          <p className="text-sm sm:text-base font-medium text-slate-900 mb-3">
            {section.reflectionQuestion}
          </p>

          <label htmlFor={`refleksi-${section.id}`} className="sr-only">
            Tuliskan jawaban refleksimu untuk {section.code}
          </label>
          <textarea
            id={`refleksi-${section.id}`}
            rows={2}
            value={reflectionAnswers[section.id] ?? ''}
            onChange={(e) =>
              setReflectionAnswers((prev) => ({
                ...prev,
                [section.id]: e.target.value,
              }))
            }
            placeholder="Tuliskan pendapat atau catatan refleksimu di sini..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
          />

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleGuide(section.id)}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {revealedGuides[section.id]
                ? 'Sembunyikan Panduan Jawaban'
                : 'Lihat Panduan Refleksi'}
            </button>
          </div>

          {revealedGuides[section.id] && (
            <div className="mt-3 p-4 rounded-xl bg-white border border-emerald-200 text-sm text-slate-700">
              <span className="font-semibold text-emerald-800">
                Panduan Konsep:{' '}
              </span>
              {section.reflectionGuide}
            </div>
          )}
        </div>
      </article>

      {/* Bottom Prev/Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={() => hasPrev && onChangeSubbab(activeSubbabIndex - 1)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-sm font-semibold text-slate-700 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Materi Sebelumnya
        </button>

        {hasNext ? (
          <button
            type="button"
            onClick={() => onChangeSubbab(activeSubbabIndex + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
          >
            Materi Berikutnya
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('stem')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold whitespace-nowrap"
          >
            Lanjut ke Eksplorasi STEM
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
