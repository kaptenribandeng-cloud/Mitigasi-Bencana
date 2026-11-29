import { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { disasterSimulations, type DisasterId } from '../data/simulasiData';
import { ResilientImage } from './ResilientImage';

interface SimulasiPageProps {
  completedSimulations: DisasterId[];
  onCompleteSimulation: (id: DisasterId) => void;
}

function DisasterSituationIllustration({
  disasterId,
  phaseIndex,
}: {
  disasterId: DisasterId;
  phaseIndex: number;
}) {
  const phaseLabel =
    phaseIndex === 0
      ? 'Fase Prabencana'
      : phaseIndex === 1
        ? 'Fase Saat Bencana'
        : 'Fase Pascabencana';

  if (disasterId === 'gempa') {
    return (
      <svg
        viewBox="0 0 420 200"
        className="w-full h-48 rounded-xl bg-amber-50 border border-slate-200"
        role="img"
        aria-label={`Ilustrasi situasi Gempa Bumi - ${phaseLabel}`}
      >
        <rect x="0" y="0" width="420" height="150" fill="#FEF3C7" />
        <rect x="0" y="150" width="420" height="50" fill="#D97706" opacity="0.25" />
        <rect x="130" y="55" width="160" height="95" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="175" y="105" width="70" height="8" fill="#0369A1" />
        <rect x="182" y="113" width="6" height="37" fill="#0369A1" />
        <rect x="232" y="113" width="6" height="37" fill="#0369A1" />
        {/* Karakter siswa berlindung */}
        <circle cx="208" cy="126" r="8" fill="#EA580C" />
        <path d="M 196 146 Q 208 132 220 146" fill="#0284C7" />
        <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
          Gempa Bumi · {phaseLabel}
        </text>
      </svg>
    );
  }

  if (disasterId === 'banjir') {
    return (
      <svg
        viewBox="0 0 420 200"
        className="w-full h-48 rounded-xl bg-sky-50 border border-slate-200"
        role="img"
        aria-label={`Ilustrasi situasi Banjir - ${phaseLabel}`}
      >
        <rect x="0" y="0" width="420" height="200" fill="#E0F2FE" />
        <rect x="65" y="68" width="110" height="82" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <polygon points="55,68 120,30 185,68" fill="#EA580C" />
        <rect x="0" y={phaseIndex === 1 ? 115 : 145} width="420" height={phaseIndex === 1 ? 85 : 55} fill="#0284C7" opacity="0.75" />
        <rect x="255" y="75" width="105" height="75" fill="#059669" opacity="0.2" stroke="#059669" strokeWidth="2" />
        <text x="272" y="115" fill="#065F46" fontSize="11" fontWeight="700">
          Titik Aman Tinggi
        </text>
        <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
          Banjir · {phaseLabel}
        </text>
      </svg>
    );
  }

  if (disasterId === 'longsor') {
    return (
      <svg
        viewBox="0 0 420 200"
        className="w-full h-48 rounded-xl bg-emerald-50 border border-slate-200"
        role="img"
        aria-label={`Ilustrasi situasi Tanah Longsor - ${phaseLabel}`}
      >
        <rect x="0" y="0" width="420" height="200" fill="#ECFDF5" />
        <polygon points="0,190 0,35 215,190" fill="#78350F" opacity="0.8" />
        <circle cx="50" cy="60" r="18" fill="#059669" />
        <circle cx="95" cy="92" r="18" fill="#059669" />
        <rect x="275" y="132" width="75" height="58" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <polygon points="268,132 312,102 356,132" fill="#EA580C" />
        <rect x="0" y="185" width="420" height="15" fill="#475569" />
        <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
          Tanah Longsor · {phaseLabel}
        </text>
      </svg>
    );
  }

  if (disasterId === 'gunung') {
    return (
      <svg
        viewBox="0 0 420 200"
        className="w-full h-48 rounded-xl bg-orange-50 border border-slate-200"
        role="img"
        aria-label={`Ilustrasi situasi Gunung Meletus - ${phaseLabel}`}
      >
        <rect x="0" y="0" width="420" height="200" fill="#FFF7ED" />
        <polygon points="75,185 190,50 230,50 345,185" fill="#475569" />
        <circle cx="210" cy="34" r="22" fill="#94A3B8" />
        <circle cx="186" cy="38" r="16" fill="#CBD5E1" />
        <circle cx="234" cy="38" r="16" fill="#CBD5E1" />
        <rect x="198" y="50" width="24" height="35" fill="#EA580C" />
        <rect x="0" y="185" width="420" height="15" fill="#059669" />
        <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
          Gunung Meletus · {phaseLabel}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full h-48 rounded-xl bg-sky-50 border border-slate-200"
      role="img"
      aria-label={`Ilustrasi situasi Tsunami - ${phaseLabel}`}
    >
      <rect x="0" y="0" width="420" height="200" fill="#E0F2FE" />
      <path d="M 0 135 Q 90 75 180 140 L 180 200 L 0 200 Z" fill="#0284C7" />
      <polygon points="220,200 315,75 420,75 420,200" fill="#059669" opacity="0.85" />
      <rect x="330" y="48" width="48" height="27" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <text x="315" y="125" fill="#FFFFFF" fontSize="11" fontWeight="700">
        Dataran Tinggi Aman
      </text>
      <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
        Tsunami · {phaseLabel}
      </text>
    </svg>
  );
}

export function SimulasiPage({
  completedSimulations,
  onCompleteSimulation,
}: SimulasiPageProps) {
  const [selectedDisasterId, setSelectedDisasterId] =
    useState<DisasterId>('gempa');
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<
    Record<string, number>
  >({});

  const sim =
    disasterSimulations.find((d) => d.id === selectedDisasterId) ??
    disasterSimulations[0];
  const currentPhase = sim.phases[phaseIdx];
  const choiceKey = `${sim.id}-${phaseIdx}`;
  const chosenIdx = selectedChoices[choiceKey];
  const chosenObj =
    chosenIdx !== undefined ? currentPhase.choices[chosenIdx] : null;

  const handleSelectDisaster = (id: DisasterId) => {
    setSelectedDisasterId(id);
    setPhaseIdx(0);
  };

  const handleChooseAction = (idx: number) => {
    setSelectedChoices((prev) => ({ ...prev, [choiceKey]: idx }));
    const nextMap = { ...selectedChoices, [choiceKey]: idx };
    const allSafeOrTried = [0, 1, 2].every(
      (p) => nextMap[`${sim.id}-${p}`] !== undefined
    );
    if (allSafeOrTried) {
      onCompleteSimulation(sim.id);
    }
  };

  const handleResetDisaster = () => {
    setSelectedChoices((prev) => {
      const copy = { ...prev };
      delete copy[`${sim.id}-0`];
      delete copy[`${sim.id}-1`];
      delete copy[`${sim.id}-2`];
      return copy;
    });
    setPhaseIdx(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-slate-200 rounded-2xl p-6">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-orange-600 mb-1">
            Simulasi Mitigasi Bencana · {completedSimulations.length}/5 Bencana Disimulasikan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Latihan Pengambilan Keputusan Sebelum, Saat, dan Setelah Bencana
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pilih jenis bencana di bawah ini, pelajari skenarionya, lalu tentukan
            tindakan paling aman berdasarkan panduan kesiapsiagaan kebencanaan.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-40 rounded-xl overflow-hidden border border-slate-200">
            <ResilientImage
              src="/src/assets/images/simulasi_bencana_scene_1795901528392.jpg"
              alt="Simulasi evakuasi sekolah aman bencana menuju titik kumpul"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 5 Disaster Selector */}
      <div
        role="tablist"
        aria-label="Pilih Jenis Bencana"
        className="flex flex-wrap gap-2"
      >
        {disasterSimulations.map((item) => {
          const active = item.id === sim.id;
          const done = completedSimulations.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectDisaster(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap ${
                active
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{item.name}</span>
              {done && (
                <CheckCircle2
                  className={`w-4 h-4 ${active ? 'text-emerald-200' : 'text-emerald-600'}`}
                  aria-label="Selesai"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Simulation Stage */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{sim.name}</h2>
            <p className="text-sm text-slate-600">{sim.tagline}</p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {sim.phases.map((p, idx) => (
              <button
                key={p.phase}
                type="button"
                onClick={() => setPhaseIdx(idx)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  phaseIdx === idx
                    ? 'bg-white text-sky-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {idx + 1}. {p.phase}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <DisasterSituationIllustration
              disasterId={sim.id}
              phaseIndex={phaseIdx}
            />
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-sky-700 mb-1">
                Skenario · {currentPhase.phase}
              </p>
              <p className="text-sm text-slate-800 leading-relaxed">
                {currentPhase.scenario}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-bold text-slate-900">
              Pilih Tindakan yang Harus Kamu Lakukan:
            </p>
            <div className="space-y-3">
              {currentPhase.choices.map((choice, idx) => {
                const isSelected = chosenIdx === idx;
                let style =
                  'border-slate-200 bg-white hover:border-sky-400 text-slate-800';
                if (isSelected) {
                  style = choice.isSafe
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                    : 'border-orange-500 bg-orange-50 text-orange-950';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChooseAction(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition-colors ${style}`}
                  >
                    <span className="font-bold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {choice.label}
                  </button>
                );
              })}
            </div>

            {chosenObj && (
              <div
                role="status"
                className={`p-5 rounded-xl border space-y-2 ${
                  chosenObj.isSafe
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-orange-50 border-orange-200 text-orange-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {chosenObj.isSafe ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-orange-700 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {chosenObj.isSafe
                      ? 'Pilihan Tepat & Aman!'
                      : 'Konsekuensi Berisiko!'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">
                  <strong>Konsekuensi:</strong> {chosenObj.consequence}
                </p>
                <p className="text-sm leading-relaxed pt-1 border-t border-black/10">
                  <strong>Penjelasan Tindakan Benar:</strong>{' '}
                  {chosenObj.safeExplanation}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetDisaster}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs sm:text-sm font-medium text-slate-700 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Ulangi Simulasi {sim.name}
              </button>

              {phaseIdx < 2 && (
                <button
                  type="button"
                  onClick={() => setPhaseIdx((p) => Math.min(2, p + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap"
                >
                  Lanjut Fase Berikutnya
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
