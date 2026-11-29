import { useState } from 'react';
import {
  Atom,
  Cpu,
  Wrench,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Play,
} from 'lucide-react';
import {
  mathChallenges,
  mathDistrictData,
  sciencePhenomena,
  techFunctionOptions,
  techItems,
} from '../data/stemData';
import type { DrainageDesignConfig, QuakeDesignConfig } from '../types';
import {
  calculateDisasterRisk,
  calculateEvacuationMetrics,
  evaluateDrainageDesign,
  evaluateQuakeDesign,
} from '../utils/learningLogic';
import { ResilientImage } from './ResilientImage';

interface StemPageProps {
  completedActivities: string[];
  onCompleteActivity: (activityId: string) => void;
}

type StemTab = 'science' | 'technology' | 'engineering' | 'mathematics';

function ScienceDiagramSvg({
  phenomenonId,
  activeStage,
}: {
  phenomenonId: 'gempa' | 'gunung' | 'banjir';
  activeStage: number;
}) {
  if (phenomenonId === 'gempa') {
    return (
      <svg
        viewBox="0 0 480 240"
        className="w-full h-56 rounded-xl bg-sky-50 border border-slate-200"
        role="img"
        aria-label="Diagram proses subduksi lempeng dan pelepasan gelombang gempa bumi"
      >
        <rect x="0" y="0" width="480" height="80" fill="#E0F2FE" />
        <rect x="0" y="80" width="480" height="160" fill="#FDE68A" />
        {/* Lempeng Samudra */}
        <path
          d={
            activeStage >= 1
              ? 'M 0 110 L 210 110 L 340 220 L 280 240 L 175 155 L 0 155 Z'
              : 'M 0 110 L 180 110 L 290 210 L 240 230 L 150 155 L 0 155 Z'
          }
          fill="#0369A1"
        />
        {/* Lempeng Benua */}
        <path
          d="M 190 95 L 480 95 L 480 175 L 265 175 L 190 115 Z"
          fill="#D97706"
        />
        <rect x="0" y="80" width="220" height="30" fill="#0284C7" opacity="0.7" />
        {/* Rumah di permukaan */}
        <rect x="330" y="62" width="38" height="33" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <polygon points="325,62 349,44 373,62" fill="#EA580C" />
        {/* Titik kunci / Hiposentrum */}
        <circle
          cx="220"
          cy="128"
          r={activeStage === 2 ? 12 : activeStage === 3 ? 16 : 8}
          fill={activeStage >= 2 ? '#DC2626' : '#F59E0B'}
        />
        {/* Gelombang seismik pada tahap 3 */}
        {activeStage === 3 && (
          <>
            <circle cx="220" cy="128" r="34" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="220" cy="128" r="62" fill="none" stroke="#EA580C" strokeWidth="2" strokeDasharray="5 5" />
            <circle cx="220" cy="128" r="92" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          </>
        )}
        <text x="18" y="136" fill="#FFFFFF" fontSize="12" fontWeight="600">
          Lempeng Samudra
        </text>
        <text x="295" y="140" fill="#FFFFFF" fontSize="12" fontWeight="600">
          Lempeng Benua
        </text>
        <text x="16" y="25" fill="#0F172A" fontSize="12" fontWeight="700">
          Tahap {activeStage}: {activeStage === 1 ? 'Tumbukan Lempeng' : activeStage === 2 ? 'Akumulasi Energi' : 'Gelombang Seismik'}
        </text>
      </svg>
    );
  }

  if (phenomenonId === 'gunung') {
    return (
      <svg
        viewBox="0 0 480 240"
        className="w-full h-56 rounded-xl bg-sky-50 border border-slate-200"
        role="img"
        aria-label="Diagram proses naiknya magma dan letusan gunung berapi"
      >
        <rect x="0" y="0" width="480" height="170" fill="#E0F2FE" />
        <rect x="0" y="170" width="480" height="70" fill="#78350F" />
        {/* Tubuh gunung */}
        <polygon points="110,170 220,55 260,55 370,170" fill="#475569" />
        {/* Dapur magma */}
        <ellipse
          cx="240"
          cy="205"
          rx={activeStage >= 2 ? 75 : 58}
          ry="24"
          fill="#EA580C"
        />
        {/* Pipa magma */}
        <rect x="229" y={activeStage >= 2 ? 55 : 115} width="22" height={activeStage >= 2 ? 150 : 90} fill="#F97316" />
        {/* Awan erupsi */}
        {activeStage === 3 && (
          <g>
            <circle cx="240" cy="36" r="24" fill="#64748B" />
            <circle cx="215" cy="40" r="18" fill="#94A3B8" />
            <circle cx="268" cy="38" r="19" fill="#94A3B8" />
            <path d="M 225 55 L 185 110" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            <path d="M 255 55 L 295 110" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
        <text x="16" y="25" fill="#0F172A" fontSize="12" fontWeight="700">
          Tahap {activeStage}: {activeStage === 1 ? 'Pembentukan Magma' : activeStage === 2 ? 'Tekanan Gas Meningkat' : 'Erupsi Kawah'}
        </text>
        <text x="195" y="210" fill="#FFFFFF" fontSize="12" fontWeight="600">
          Dapur Magma
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 240"
      className="w-full h-56 rounded-xl bg-sky-50 border border-slate-200"
      role="img"
      aria-label="Diagram siklus hujan, infiltrasi tanah, dan peluapan sungai penyebab banjir"
    >
      <rect x="0" y="0" width="480" height="145" fill="#E0F2FE" />
      <rect x="0" y="145" width="480" height="95" fill="#D1FAE5" />
      {/* Bukit hulu */}
      <polygon points="0,145 0,65 140,145" fill="#059669" />
      {/* Awan hujan */}
      <ellipse cx="95" cy="34" rx="46" ry="18" fill="#64748B" />
      {activeStage >= 1 && (
        <g stroke="#0284C7" strokeWidth="2">
          <line x1="70" y1="54" x2="64" y2="78" />
          <line x1="95" y1="54" x2="89" y2="78" />
          <line x1="120" y1="54" x2="114" y2="78" />
        </g>
      )}
      {/* Permukaan aspal/beton */}
      <rect x="145" y="140" width="160" height="10" fill="#475569" />
      {/* Sungai */}
      <path d="M 305 145 L 330 190 L 420 190 L 445 145 Z" fill="#CBD5E1" />
      <rect
        x="305"
        y={activeStage === 3 ? 128 : activeStage === 2 ? 150 : 168}
        width="140"
        height={activeStage === 3 ? 62 : activeStage === 2 ? 40 : 22}
        fill="#0284C7"
        opacity="0.85"
      />
      {/* Rumah di hilir */}
      <rect x="425" y="106" width="38" height="34" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <polygon points="420,106 444,88 468,106" fill="#EA580C" />
      <text x="155" y="166" fill="#0F172A" fontSize="11" fontWeight="600">
        Permukaan Kedap Air
      </text>
      <text x="16" y="25" fill="#0F172A" fontSize="12" fontWeight="700">
        Tahap {activeStage}: {activeStage === 1 ? 'Hujan Lebat Hulu' : activeStage === 2 ? 'Infiltrasi Rendah' : 'Sungai Meluap'}
      </text>
    </svg>
  );
}

export function StemPage({
  completedActivities,
  onCompleteActivity,
}: StemPageProps) {
  const [activeTab, setActiveTab] = useState<StemTab>('science');

  // Science state
  const [selectedPhenomIdx, setSelectedPhenomIdx] = useState(0);
  const [scienceStage, setScienceStage] = useState(1);
  const [scienceAnswer, setScienceAnswer] = useState<Record<string, number>>({});

  // Technology matching state
  const [techMatches, setTechMatches] = useState<Record<string, string>>({});
  const [techChecked, setTechChecked] = useState(false);

  // Engineering state
  const [engChallenge, setEngChallenge] = useState<'gempa' | 'drainase'>('gempa');
  const [quakeConfig, setQuakeConfig] = useState<QuakeDesignConfig>({
    foundation: 'dangkal',
    bracing: 'tanpa_pengaku',
    roof: 'genteng_berat',
    symmetry: 'asimetris',
  });
  const [drainConfig, setDrainConfig] = useState<DrainageDesignConfig>({
    channelWidthCm: 60,
    slopePercent: 1,
    bioporeCount: 2,
    permeablePaving: false,
  });
  const [engTested, setEngTested] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  // Mathematics state
  const [hazardIdx, setHazardIdx] = useState(7);
  const [vulnIdx, setVulnIdx] = useState(6);
  const [capIdx, setCapIdx] = useState(4);
  const [simDistM, setSimDistM] = useState(900);
  const [simSpeedMs, setSimSpeedMs] = useState(1.5);
  const [mathAnswers, setMathAnswers] = useState<Record<number, number>>({});

  const currentPhenom = sciencePhenomena[selectedPhenomIdx];
  const selectedSciChoice = scienceAnswer[currentPhenom.id];

  const handleSelectScienceChoice = (optionIdx: number) => {
    setScienceAnswer((prev) => ({ ...prev, [currentPhenom.id]: optionIdx }));
    if (optionIdx === currentPhenom.correctIndex) {
      onCompleteActivity('science');
    }
  };

  const handleCheckTech = () => {
    setTechChecked(true);
    const allCorrect = techItems.every(
      (item) => techMatches[item.id] === item.correctFunctionId
    );
    if (allCorrect) {
      onCompleteActivity('technology');
    }
  };

  const techCorrectCount = techItems.filter(
    (item) => techMatches[item.id] === item.correctFunctionId
  ).length;

  const quakeEval = evaluateQuakeDesign(quakeConfig);
  const drainEval = evaluateDrainageDesign(drainConfig);
  const activeEval = engChallenge === 'gempa' ? quakeEval : drainEval;

  const handleRunEngineeringTest = () => {
    setEngTested(true);
    if (engChallenge === 'gempa') {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 1200);
    }
    if (activeEval.passed) {
      onCompleteActivity('engineering');
    }
  };

  const riskCalc = calculateDisasterRisk(hazardIdx, vulnIdx, capIdx);
  const evacCalc = calculateEvacuationMetrics(simDistM, simSpeedMs, 500, 45, 300);

  const handleMathChoice = (qId: number, idx: number, correctIdx: number) => {
    const next = { ...mathAnswers, [qId]: idx };
    setMathAnswers(next);
    const solvedAll = mathChallenges.every((c) => next[c.id] === c.correctIndex);
    if (solvedAll || (idx === correctIdx && Object.keys(next).length >= 2)) {
      onCompleteActivity('mathematics');
    }
  };

  const tabs: { id: StemTab; label: string; icon: typeof Atom }[] = [
    { id: 'science', label: '1. Science', icon: Atom },
    { id: 'technology', label: '2. Technology', icon: Cpu },
    { id: 'engineering', label: '3. Engineering', icon: Wrench },
    { id: 'mathematics', label: '4. Mathematics', icon: Calculator },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            Eksplorasi STEM · {completedActivities.length}/4 Aktivitas Terselesaikan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Laboratorium Interaktif Mitigasi Bencana Berbasis STEM
          </h1>
        </div>
      </div>

      {/* 4 Activity Tabs */}
      <div
        role="tablist"
        aria-label="Aktivitas Eksplorasi STEM"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          const done = completedActivities.includes(tab.id);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-sky-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
              {done && (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0"
                  aria-label="Selesai"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* AKTIVITAS 1: SCIENCE */}
      {activeTab === 'science' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-sky-700">
                Aktivitas 1 · Science (Sains)
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                Bagaimana Bencana Terjadi?
              </h2>
              <p className="text-sm text-slate-600">
                Pilih jenis fenomena alam, amati tahapan prosesnya, lalu jawab pertanyaan ilmiahnya.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {sciencePhenomena.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedPhenomIdx(idx);
                    setScienceStage(1);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedPhenomIdx === idx
                      ? 'bg-sky-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.id === 'gempa'
                    ? 'Gempa Bumi'
                    : item.id === 'gunung'
                      ? 'Gunung Meletus'
                      : 'Banjir'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-4">
              <ScienceDiagramSvg
                phenomenonId={currentPhenom.id}
                activeStage={scienceStage}
              />

              <div className="flex items-center gap-2">
                {[1, 2, 3].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setScienceStage(st)}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      scienceStage === st
                        ? 'bg-sky-50 border-sky-500 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Tahap {st}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-sm font-bold text-slate-900 mb-1">
                  {currentPhenom.stages[scienceStage - 1].label}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentPhenom.stages[scienceStage - 1].explanation}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
                <p className="text-xs font-semibold text-emerald-700 mb-1">
                  Pertanyaan Analisis Ilmiah · {currentPhenom.discipline}
                </p>
                <h3 className="text-base font-bold text-slate-900 mb-4">
                  {currentPhenom.question}
                </h3>

                <div className="space-y-2.5">
                  {currentPhenom.options.map((opt, idx) => {
                    const isSelected = selectedSciChoice === idx;
                    const isCorrect = idx === currentPhenom.correctIndex;
                    let btnStyle =
                      'border-slate-200 bg-white hover:border-sky-400 text-slate-800';
                    if (selectedSciChoice !== undefined) {
                      if (isSelected && isCorrect) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'border-orange-500 bg-orange-50 text-orange-950';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectScienceChoice(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors ${btnStyle}`}
                      >
                        <span className="font-semibold mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedSciChoice !== undefined && (
                  <div
                    role="status"
                    className={`mt-4 p-4 rounded-xl border text-sm ${
                      selectedSciChoice === currentPhenom.correctIndex
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-orange-50 border-orange-200 text-orange-950'
                    }`}
                  >
                    <p className="font-bold mb-1">
                      {selectedSciChoice === currentPhenom.correctIndex
                        ? 'Jawaban Tepat!'
                        : 'Perlu Ditinjau Lagi'}
                    </p>
                    <p>
                      {selectedSciChoice === currentPhenom.correctIndex
                        ? currentPhenom.feedbackCorrect
                        : currentPhenom.feedbackWrong}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AKTIVITAS 2: TECHNOLOGY */}
      {activeTab === 'technology' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-slate-100 pb-6">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-emerald-700 mb-1">
                Aktivitas 2 · Technology (Teknologi)
              </p>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Teknologi Penyelamat Kehidupan
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sistem Peringatan Dini (Early Warning System) dan pemetaan digital
                memberi warga waktu berharga untuk menyelamatkan diri. Cocokkan
                setiap perangkat teknologi di bawah ini dengan fungsi utamanya!
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 h-44">
                <ResilientImage
                  src="/src/assets/images/stem_teknologi_ews_1795901528651.jpg"
                  alt="Ilustrasi isometrik seismograf, sensor ketinggian air, buoy tsunami, dan tablet peta SIG"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {techItems.map((item) => {
              const selectedFn = techMatches[item.id] ?? '';
              const isMatchCorrect =
                techChecked && selectedFn === item.correctFunctionId;
              const isMatchWrong =
                techChecked && selectedFn !== item.correctFunctionId;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-5 space-y-3 ${
                    isMatchCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : isMatchWrong
                        ? 'border-orange-300 bg-orange-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {item.shortCode} · Bencana: {item.disasterType}
                    </p>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor={`tech-select-${item.id}`}
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Pilih Fungsi Teknologi:
                    </label>
                    <select
                      id={`tech-select-${item.id}`}
                      value={selectedFn}
                      onChange={(e) => {
                        setTechMatches((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }));
                        setTechChecked(false);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-600 focus:outline-none"
                    >
                      <option value="">-- Pilih fungsi yang sesuai --</option>
                      {techFunctionOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {techChecked && (
                    <p
                      className={`text-xs font-semibold flex items-center gap-1.5 ${
                        isMatchCorrect ? 'text-emerald-700' : 'text-orange-700'
                      }`}
                    >
                      {isMatchCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          Cocok! Fungsi teknologi ini sudah tepat.
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          Belum sesuai, coba baca kembali deskripsi alatnya.
                        </>
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCheckTech}
                className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
              >
                Periksa Pencocokan
              </button>
              <button
                type="button"
                onClick={() => {
                  setTechMatches({});
                  setTechChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm font-medium text-slate-700 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Ulangi
              </button>
            </div>

            {techChecked && (
              <p className="text-sm font-bold text-slate-900 tabular-nums">
                Skor Pencocokan: {techCorrectCount} / {techItems.length} Benar
              </p>
            )}
          </div>
        </section>
      )}

      {/* AKTIVITAS 3: ENGINEERING */}
      {activeTab === 'engineering' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-orange-600 mb-1">
                Aktivitas 3 · Engineering (Rekayasa)
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                Rancang Solusi Mitigasi Bencana
              </h2>
              <p className="text-sm text-slate-600">
                Ikuti tahapan rekayasa: Identifikasi Masalah → Perancangan → Pengujian → Evaluasi → Perbaikan.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEngChallenge('gempa');
                  setEngTested(false);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                  engChallenge === 'gempa'
                    ? 'bg-orange-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Proyek A: Bangunan Tahan Gempa
              </button>
              <button
                type="button"
                onClick={() => {
                  setEngChallenge('drainase');
                  setEngTested(false);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                  engChallenge === 'drainase'
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Proyek B: Drainase Anti-Banjir
              </button>
            </div>
          </div>

          {/* 5 Engineering Steps Indicator */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {[
              '1. Identifikasi Masalah',
              '2. Perancangan Solusi',
              '3. Pengujian Simulasi',
              '4. Evaluasi Hasil',
              '5. Perbaikan Desain',
            ].map((stepLabel, idx) => {
              const activeStep =
                !engTested && idx <= 1
                  ? true
                  : engTested && activeEval.passed
                    ? true
                    : engTested && idx <= 3;
              return (
                <div
                  key={stepLabel}
                  className={`p-2.5 rounded-lg border font-medium text-center ${
                    activeStep
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  {stepLabel}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: Live SVG Blueprint/Simulation */}
            <div className="lg:col-span-6 space-y-4">
              {engChallenge === 'gempa' ? (
                <div
                  className={`rounded-xl border border-slate-200 bg-sky-50 p-4 ${
                    isShaking ? 'animate-shake-sim' : ''
                  }`}
                >
                  <svg
                    viewBox="0 0 420 240"
                    className="w-full h-56"
                    role="img"
                    aria-label="Simulasi struktur bangunan tahan gempa"
                  >
                    <rect x="0" y="190" width="420" height="50" fill="#94A3B8" />
                    {/* Pondasi */}
                    <rect
                      x={quakeConfig.symmetry === 'simetris' ? 110 : 95}
                      y={quakeConfig.foundation === 'beton_bertulang' ? 185 : 188}
                      width={quakeConfig.symmetry === 'simetris' ? 200 : 225}
                      height={quakeConfig.foundation === 'beton_bertulang' ? 30 : 12}
                      fill={
                        quakeConfig.foundation === 'beton_bertulang'
                          ? '#334155'
                          : '#CBD5E1'
                      }
                    />
                    {/* Dinding / Rangka Utama */}
                    <rect
                      x={quakeConfig.symmetry === 'simetris' ? 125 : 110}
                      y="90"
                      width="170"
                      height="98"
                      fill="#FFFFFF"
                      stroke="#0F172A"
                      strokeWidth="3"
                    />
                    {/* Tambahan asimetris jika dipilih */}
                    {quakeConfig.symmetry === 'asimetris' && (
                      <rect
                        x="280"
                        y="125"
                        width="45"
                        height="63"
                        fill="#E2E8F0"
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                    )}
                    {/* Pengaku Silang */}
                    {quakeConfig.bracing === 'rangka_silang' && (
                      <g stroke="#0369A1" strokeWidth="3">
                        <line x1="128" y1="93" x2="292" y2="185" />
                        <line x1="292" y1="93" x2="128" y2="185" />
                      </g>
                    )}
                    {/* Atap */}
                    <polygon
                      points={
                        quakeConfig.symmetry === 'simetris'
                          ? '110,90 210,36 310,90'
                          : '100,90 200,36 300,90'
                      }
                      fill={
                        quakeConfig.roof === 'atap_ringan'
                          ? '#059669'
                          : '#B91C1C'
                      }
                    />
                    {/* Retakan visual jika pengujian gagal */}
                    {engTested && !quakeEval.passed && (
                      <g stroke="#DC2626" strokeWidth="2.5" fill="none">
                        <polyline points="145,105 162,130 150,152 168,175" />
                        <polyline points="268,108 250,136 264,160" />
                      </g>
                    )}
                    <text x="14" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
                      Pratinjau Struktur Rumah ({quakeConfig.symmetry === 'simetris' ? 'Denah Simetris' : 'Denah Asimetris'})
                    </text>
                  </svg>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-sky-50 p-4">
                  <svg
                    viewBox="0 0 420 240"
                    className="w-full h-56"
                    role="img"
                    aria-label="Simulasi penampang sistem drainase anti banjir"
                  >
                    <rect x="0" y="0" width="420" height="130" fill="#E0F2FE" />
                    {/* Tanah */}
                    <rect x="0" y="130" width="420" height="110" fill="#D97706" opacity="0.25" />
                    {/* Paving */}
                    <rect
                      x="15"
                      y="124"
                      width="170"
                      height="10"
                      fill={drainConfig.permeablePaving ? '#059669' : '#475569'}
                    />
                    {/* Lubang Biopori */}
                    {Array.from({ length: Math.min(6, Math.ceil(drainConfig.bioporeCount / 2)) }).map(
                      (_, i) => (
                        <rect
                          key={i}
                          x={30 + i * 26}
                          y="134"
                          width="7"
                          height="48"
                          fill="#0284C7"
                          rx="2"
                        />
                      )
                    )}
                    {/* Saluran Drainase */}
                    {(() => {
                      const pxWidth = 40 + ((drainConfig.channelWidthCm - 40) / 120) * 90;
                      const overflow = engTested && !drainEval.passed;
                      return (
                        <g>
                          <rect
                            x="215"
                            y="128"
                            width={pxWidth}
                            height="64"
                            fill="#FFFFFF"
                            stroke="#0F172A"
                            strokeWidth="2.5"
                          />
                          <rect
                            x="217"
                            y={overflow ? 116 : 152}
                            width={overflow ? pxWidth + 55 : pxWidth - 4}
                            height={overflow ? 74 : 38}
                            fill="#0284C7"
                            opacity="0.75"
                          />
                        </g>
                      );
                    })()}
                    <text x="16" y="24" fill="#0F172A" fontSize="12" fontWeight="700">
                      Lebar Saluran: {drainConfig.channelWidthCm} cm · Kemiringan: {drainConfig.slopePercent}%
                    </text>
                  </svg>
                </div>
              )}

              {engTested && (
                <div
                  role="status"
                  className={`p-4 rounded-xl border ${
                    activeEval.passed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-orange-50 border-orange-200 text-orange-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="font-bold text-sm">
                      Status Uji: {activeEval.statusLabel}
                    </p>
                    <p className="font-bold text-sm tabular-nums">
                      Skor Ketangguhan: {activeEval.score}/100
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed mb-2">{activeEval.summary}</p>
                  {activeEval.improvements.length > 0 && (
                    <ul className="text-xs space-y-1 list-disc pl-4">
                      {activeEval.improvements.map((imp, i) => (
                        <li key={i}>{imp}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-6 space-y-4">
              {engChallenge === 'gempa' ? (
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
                  <p className="text-sm font-bold text-slate-900">
                    Parameter Desain Rumah Tahan Gempa
                  </p>

                  <div>
                    <label htmlFor="quake-foundation" className="block text-xs font-semibold text-slate-700 mb-1">
                      1. Jenis Pondasi
                    </label>
                    <select
                      id="quake-foundation"
                      value={quakeConfig.foundation}
                      onChange={(e) => {
                        setQuakeConfig((p) => ({
                          ...p,
                          foundation: e.target.value as QuakeDesignConfig['foundation'],
                        }));
                        setEngTested(false);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="dangkal">Pondasi Batu Kali Dangkal Tanpa Pengikat</option>
                      <option value="beton_bertulang">Pondasi Beton Bertulang Dalam</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quake-bracing" className="block text-xs font-semibold text-slate-700 mb-1">
                      2. Pengaku Struktur (Bracing)
                    </label>
                    <select
                      id="quake-bracing"
                      value={quakeConfig.bracing}
                      onChange={(e) => {
                        setQuakeConfig((p) => ({
                          ...p,
                          bracing: e.target.value as QuakeDesignConfig['bracing'],
                        }));
                        setEngTested(false);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="tanpa_pengaku">Tanpa Pengaku Diagonal</option>
                      <option value="rangka_silang">Rangka Silang (Cross-Bracing)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quake-roof" className="block text-xs font-semibold text-slate-700 mb-1">
                      3. Material Atap
                    </label>
                    <select
                      id="quake-roof"
                      value={quakeConfig.roof}
                      onChange={(e) => {
                        setQuakeConfig((p) => ({
                          ...p,
                          roof: e.target.value as QuakeDesignConfig['roof'],
                        }));
                        setEngTested(false);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="genteng_berat">Genteng Beton/Tanah Berat</option>
                      <option value="atap_ringan">Atap Rangka &amp; Penutup Ringan</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quake-symmetry" className="block text-xs font-semibold text-slate-700 mb-1">
                      4. Bentuk Denah Bangunan
                    </label>
                    <select
                      id="quake-symmetry"
                      value={quakeConfig.symmetry}
                      onChange={(e) => {
                        setQuakeConfig((p) => ({
                          ...p,
                          symmetry: e.target.value as QuakeDesignConfig['symmetry'],
                        }));
                        setEngTested(false);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="asimetris">Bentuk L / Asimetris Tanpa Dilatasi</option>
                      <option value="simetris">Bentuk Persegi / Simetris Seimbang</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
                  <p className="text-sm font-bold text-slate-900">
                    Parameter Desain Sistem Drainase Anti-Banjir
                  </p>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <label htmlFor="drain-width">1. Lebar Saluran Drainase</label>
                      <span className="font-mono tabular-nums">{drainConfig.channelWidthCm} cm</span>
                    </div>
                    <input
                      id="drain-width"
                      type="range"
                      min={40}
                      max={160}
                      step={10}
                      value={drainConfig.channelWidthCm}
                      onChange={(e) => {
                        setDrainConfig((p) => ({
                          ...p,
                          channelWidthCm: Number(e.target.value),
                        }));
                        setEngTested(false);
                      }}
                      className="w-full accent-sky-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <label htmlFor="drain-slope">2. Kemiringan Saluran</label>
                      <span className="font-mono tabular-nums">{drainConfig.slopePercent}%</span>
                    </div>
                    <input
                      id="drain-slope"
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={drainConfig.slopePercent}
                      onChange={(e) => {
                        setDrainConfig((p) => ({
                          ...p,
                          slopePercent: Number(e.target.value),
                        }));
                        setEngTested(false);
                      }}
                      className="w-full accent-sky-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <label htmlFor="drain-biopore">3. Jumlah Lubang Resapan Biopori</label>
                      <span className="font-mono tabular-nums">{drainConfig.bioporeCount} titik</span>
                    </div>
                    <input
                      id="drain-biopore"
                      type="range"
                      min={0}
                      max={12}
                      step={1}
                      value={drainConfig.bioporeCount}
                      onChange={(e) => {
                        setDrainConfig((p) => ({
                          ...p,
                          bioporeCount: Number(e.target.value),
                        }));
                        setEngTested(false);
                      }}
                      className="w-full accent-sky-700"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label htmlFor="drain-paving" className="text-xs font-semibold text-slate-700">
                      4. Gunakan Paving Berpori (Permeable Paving)
                    </label>
                    <input
                      id="drain-paving"
                      type="checkbox"
                      checked={drainConfig.permeablePaving}
                      onChange={(e) => {
                        setDrainConfig((p) => ({
                          ...p,
                          permeablePaving: e.target.checked,
                        }));
                        setEngTested(false);
                      }}
                      className="w-5 h-5 accent-emerald-600 rounded"
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleRunEngineeringTest}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Uji Solusi Melalui Simulasi
              </button>
            </div>
          </div>
        </section>
      )}

      {/* AKTIVITAS 4: MATHEMATICS */}
      {activeTab === 'mathematics' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1">
                Aktivitas 4 · Mathematics (Matematika)
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                Hitung Risiko, Kerusakan, dan Waktu Evakuasi Bencana
              </h2>
            </div>
            <p className="text-xs bg-amber-50 border border-amber-200 text-amber-900 px-3 py-2 rounded-lg max-w-md">
              Catatan: Seluruh angka berikut merupakan <strong>data latihan simulasi pembelajaran</strong> untuk melatih analisis matematis, bukan data resmi kejadian bencana.
            </p>
          </div>

          {/* Data Table & Comparative SVG Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <th className="py-3 px-4 font-semibold">Wilayah Simulasi</th>
                    <th className="py-3 px-3 font-semibold text-right">Penduduk Terdampak</th>
                    <th className="py-3 px-3 font-semibold text-right">Bangunan Rusak / Total</th>
                    <th className="py-3 px-3 font-semibold text-right">Jarak Evakuasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {mathDistrictData.map((row) => (
                    <tr key={row.kecamatan}>
                      <td className="py-3 px-4 font-medium text-slate-900">
                        {row.kecamatan}
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700">
                        {row.pendudukTerdampak.toLocaleString('id-ID')} jiwa
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700">
                        {row.bangunanRusak} / {row.totalBangunan} (
                        {Math.round((row.bangunanRusak / row.totalBangunan) * 100)}%)
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700">
                        {row.jarakEvakuasiM} m ({row.kecepatanJalanMs} m/s)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
              <p className="text-xs font-semibold text-slate-700 mb-3">
                Grafik Persentase Kerusakan Bangunan (Data Simulasi)
              </p>
              <div className="space-y-3">
                {mathDistrictData.map((row) => {
                  const pct = Math.round(
                    (row.bangunanRusak / row.totalBangunan) * 100
                  );
                  return (
                    <div key={row.kecamatan}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-700 font-medium">
                          {row.kecamatan.replace('Kecamatan ', '')}
                        </span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-orange-600 rounded-full"
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Risk & Evacuation Simulator */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 rounded-xl bg-sky-50/50 border border-sky-200">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-sky-900">
                Kalkulator Eksplorasi Indeks Risiko: <span className="font-mono">(A × V) ÷ C</span>
              </h3>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <label htmlFor="math-hazard" className="font-semibold text-slate-700">
                      Ancaman / Hazard (A)
                    </label>
                    <span className="font-mono tabular-nums font-bold">{hazardIdx}</span>
                  </div>
                  <input
                    id="math-hazard"
                    type="range"
                    min={1}
                    max={10}
                    value={hazardIdx}
                    onChange={(e) => setHazardIdx(Number(e.target.value))}
                    className="w-full accent-orange-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label htmlFor="math-vuln" className="font-semibold text-slate-700">
                      Kerentanan / Vulnerability (V)
                    </label>
                    <span className="font-mono tabular-nums font-bold">{vulnIdx}</span>
                  </div>
                  <input
                    id="math-vuln"
                    type="range"
                    min={1}
                    max={10}
                    value={vulnIdx}
                    onChange={(e) => setVulnIdx(Number(e.target.value))}
                    className="w-full accent-orange-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label htmlFor="math-cap" className="font-semibold text-slate-700">
                      Kapasitas Mitigasi / Capacity (C)
                    </label>
                    <span className="font-mono tabular-nums font-bold">{capIdx}</span>
                  </div>
                  <input
                    id="math-cap"
                    type="range"
                    min={1}
                    max={10}
                    value={capIdx}
                    onChange={(e) => setCapIdx(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1">
                <p className="font-bold text-slate-900 tabular-nums">
                  Skor Risiko: {riskCalc.riskScore} ({riskCalc.riskLevel})
                </p>
                <p className="text-slate-600">{riskCalc.guidance}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-sky-900">
                Kalkulator Waktu Tempuh Evakuasi: <span className="font-mono">t = s ÷ v</span>
              </h3>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <label htmlFor="math-dist" className="font-semibold text-slate-700">
                      Jarak ke Titik Aman (s)
                    </label>
                    <span className="font-mono tabular-nums font-bold">{simDistM} m</span>
                  </div>
                  <input
                    id="math-dist"
                    type="range"
                    min={200}
                    max={2500}
                    step={100}
                    value={simDistM}
                    onChange={(e) => setSimDistM(Number(e.target.value))}
                    className="w-full accent-sky-700"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label htmlFor="math-speed" className="font-semibold text-slate-700">
                      Kecepatan Berjalan (v)
                    </label>
                    <span className="font-mono tabular-nums font-bold">{simSpeedMs} m/detik</span>
                  </div>
                  <input
                    id="math-speed"
                    type="range"
                    min={0.5}
                    max={3.0}
                    step={0.25}
                    value={simSpeedMs}
                    onChange={(e) => setSimSpeedMs(Number(e.target.value))}
                    className="w-full accent-sky-700"
                  />
                </div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1">
                <p className="font-bold text-slate-900 tabular-nums">
                  Estimasi Waktu Tempuh: {evacCalc.travelTimeFormatted}
                </p>
                <p className={evacCalc.isWithinGoldenTime ? 'text-emerald-700 font-medium' : 'text-orange-700 font-medium'}>
                  {evacCalc.isWithinGoldenTime
                    ? 'Memenuhi target waktu emas evakuasi cepat (≤ 15 menit).'
                    : 'Melebihi 15 menit! Perlu menambah titik kumpul/shelter evakuasi yang lebih dekat.'}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Math Questions */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Latihan Perhitungan Risiko &amp; Evakuasi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mathChallenges.map((mc) => {
                const chosen = mathAnswers[mc.id];
                return (
                  <div
                    key={mc.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {mc.id}. {mc.question}
                    </p>
                    <p className="text-xs font-mono text-sky-800">{mc.hint}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {mc.options.map((opt, oIdx) => {
                        const isSel = chosen === oIdx;
                        const isCor = oIdx === mc.correctIndex;
                        let style =
                          'bg-white border-slate-200 hover:border-sky-400 text-slate-800';
                        if (chosen !== undefined) {
                          if (isSel && isCor)
                            style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          else if (isSel && !isCor)
                            style = 'bg-orange-50 border-orange-500 text-orange-950 font-semibold';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              handleMathChoice(mc.id, oIdx, mc.correctIndex)
                            }
                            className={`px-3 py-2 rounded-lg border text-xs sm:text-sm text-left tabular-nums ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <p
                        className={`text-xs leading-relaxed ${
                          chosen === mc.correctIndex
                            ? 'text-emerald-800'
                            : 'text-orange-800'
                        }`}
                      >
                        {mc.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
