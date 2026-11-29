import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Shield,
} from 'lucide-react';
import { gameLevels, type GameDifficulty } from '../data/gameData';
import { calculateGameScore } from '../utils/learningLogic';
import { ResilientImage } from './ResilientImage';

interface GamePageProps {
  bestScore: number | null;
  onFinishGame: (score: number) => void;
}

export function GamePage({ bestScore, onFinishGame }: GamePageProps) {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<GameDifficulty | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [streakBonusTotal, setStreakBonusTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeLevel =
    gameLevels.find((l) => l.id === selectedDifficulty) ?? null;
  const currentQuestion =
    activeLevel !== null ? activeLevel.questions[questionIndex] : null;

  const startMission = (difficulty: GameDifficulty) => {
    setSelectedDifficulty(difficulty);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
    setStreakBonusTotal(0);
    setFinished(false);
  };

  const handleAnswer = (optIdx: number) => {
    if (selectedOption !== null || !activeLevel || !currentQuestion) return;
    setSelectedOption(optIdx);

    if (optIdx === currentQuestion.correctIndex) {
      const nextStreak = streak + 1;
      setCorrectCount((c) => c + 1);
      setStreak(nextStreak);
      if (nextStreak >= 2) {
        setStreakBonusTotal((b) => b + activeLevel.streakBonus);
      }
    } else {
      setStreak(0);
    }
  };

  const handleNextMission = () => {
    if (!activeLevel) return;
    if (questionIndex + 1 < activeLevel.questions.length) {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      const summary = calculateGameScore(
        correctCount,
        activeLevel.questions.length,
        activeLevel.pointsPerCorrect,
        streakBonusTotal
      );
      onFinishGame(summary.totalScore);
      setFinished(true);
    }
  };

  // Menu Screen
  if (!activeLevel) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-semibold text-orange-600 mb-2">
              Game Edukasi · IPS &amp; STEM
              {bestScore !== null ? ` · Skor Terbaik: ${bestScore}` : ''}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
              Misi Penyelamatan: Jadilah Pahlawan Mitigasi Bencana!
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Kamu berperan sebagai Agen Mitigasi Bencana muda. Pilih tingkat
              kesulitan, selesaikan 5 misi IPS &amp; STEM, kumpulkan poin, dan
              raih gelar Pahlawan Mitigasi SDGs!
            </p>
          </div>
          <div className="lg:col-span-5">
            <ResilientImage
              src="/src/assets/images/game_pahlawan_mitigasi_1795901529045.jpg"
              alt="Ilustrasi pelajar agen mitigasi bencana dengan peralatan penyelamatan"
              className="w-full h-56 lg:h-full object-cover"
            />
          </div>
        </div>

        <section aria-labelledby="pilih-level-heading">
          <h2 id="pilih-level-heading" className="text-lg font-bold text-slate-900 mb-4">
            Pilih Tingkat Kesulitan Misi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gameLevels.map((lvl) => (
              <div
                key={lvl.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="text-xs font-semibold text-sky-700 mb-1">
                    5 Misi Tantangan
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {lvl.label}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lvl.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startMission(lvl.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Mulai {lvl.label}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Final Mission Summary Screen
  if (finished) {
    const summary = calculateGameScore(
      correctCount,
      activeLevel.questions.length,
      activeLevel.pointsPerCorrect,
      streakBonusTotal
    );

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Award className="w-8 h-8" aria-hidden="true" />
          </div>

          <div>
            <p className="text-xs font-semibold text-emerald-700 mb-1">
              Misi Selesai · {activeLevel.label}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {summary.rankTitle}
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Skor Akhir</p>
              <p className="text-2xl font-bold text-orange-600 tabular-nums">
                {summary.totalScore}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Jawaban Benar</p>
              <p className="text-2xl font-bold text-emerald-700 tabular-nums">
                {summary.correctCount}/{summary.totalQuestions}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Akurasi</p>
              <p className="text-2xl font-bold text-sky-800 tabular-nums">
                {summary.accuracyPercent}%
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl mx-auto">
            {summary.motivation}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startMission(activeLevel.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Mainkan Level Ini Lagi
            </button>
            <button
              type="button"
              onClick={() => setSelectedDifficulty(null)}
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap"
            >
              Pilih Level Lain
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Mission Question Screen
  if (!currentQuestion) return null;
  const currentScore =
    correctCount * activeLevel.pointsPerCorrect + streakBonusTotal;
  const progressPct = Math.round(
    ((questionIndex + 1) / activeLevel.questions.length) * 100
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Mission HUD */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <span className="text-sm font-bold text-slate-900">
              {activeLevel.label} · Misi {questionIndex + 1} dari{' '}
              {activeLevel.questions.length}
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm tabular-nums">
            <span className="text-slate-600">
              Skor: <strong className="text-orange-600">{currentScore}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedDifficulty(null)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 underline"
            >
              Ganti Level
            </button>
          </div>
        </div>

        <div
          className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres misi penyelamatan"
        >
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            {currentQuestion.missionTitle} · {currentQuestion.tag}
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            let style =
              'border-slate-200 bg-white hover:border-sky-400 text-slate-800';

            if (selectedOption !== null) {
              if (isCorrect) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected) {
                style = 'border-orange-500 bg-orange-50 text-orange-950';
              } else {
                style = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={selectedOption !== null}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-4 rounded-xl border text-sm transition-colors ${style}`}
              >
                <span className="font-bold mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div
            role="status"
            className={`p-4 rounded-xl border space-y-1.5 ${
              selectedOption === currentQuestion.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-orange-50 border-orange-200 text-orange-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {selectedOption === currentQuestion.correctIndex ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>
                    Misi Berhasil! (+{activeLevel.pointsPerCorrect} poin)
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-orange-700" aria-hidden="true" />
                  <span>Belum Tepat, Agen! Pelajari Penjelasannya:</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed">
              {selectedOption === currentQuestion.correctIndex
                ? currentQuestion.explanationCorrect
                : currentQuestion.explanationWrong}
            </p>
          </div>
        )}

        {selectedOption !== null && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleNextMission}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
            >
              {questionIndex + 1 < activeLevel.questions.length
                ? 'Lanjut Misi Berikutnya'
                : 'Lihat Skor Akhir Misi'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
