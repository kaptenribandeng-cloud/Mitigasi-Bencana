/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { SplashScreen } from './components/SplashScreen';
import { DashboardPage } from './components/DashboardPage';
import { PetunjukPage } from './components/PetunjukPage';
import { CapaianPage } from './components/CapaianPage';
import { MateriPage } from './components/MateriPage';
import { StemPage } from './components/StemPage';
import { SimulasiPage } from './components/SimulasiPage';
import { GamePage } from './components/GamePage';
import { EvaluasiPage } from './components/EvaluasiPage';
import { HasilPage } from './components/HasilPage';
import { ProfilPage } from './components/ProfilPage';
import { evaluasiQuestions } from './data/evaluasiData';
import type { DisasterId } from './data/simulasiData';
import { calculateEvaluationResult } from './utils/learningLogic';
import type { PageId } from './types';

function getInitialPage(): PageId {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'dashboard';
    }
  }
  return 'splash';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [activeSubbabIndex, setActiveSubbabIndex] = useState<number>(0);
  const [visitedMateri, setVisitedMateri] = useState<number[]>([0]);
  const [completedStem, setCompletedStem] = useState<string[]>([]);
  const [completedSimulations, setCompletedSimulations] = useState<DisasterId[]>([]);
  const [bestGameScore, setBestGameScore] = useState<number | null>(null);

  const [studentName, setStudentName] = useState<string>('');
  const [evalAnswers, setEvalAnswers] = useState<Record<number, number>>({});
  const [evalSubmitted, setEvalSubmitted] = useState<boolean>(false);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleChangeSubbab = (index: number) => {
    setActiveSubbabIndex(index);
    setVisitedMateri((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );
  };

  const handleCompleteStem = (activityId: string) => {
    setCompletedStem((prev) =>
      prev.includes(activityId) ? prev : [...prev, activityId]
    );
  };

  const handleCompleteSimulation = (disasterId: DisasterId) => {
    setCompletedSimulations((prev) =>
      prev.includes(disasterId) ? prev : [...prev, disasterId]
    );
  };

  const handleFinishGame = (score: number) => {
    setBestGameScore((prev) => (prev === null ? score : Math.max(prev, score)));
  };

  const handleSelectEvalAnswer = (qId: number, optionIndex: number) => {
    setEvalAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  const handleSubmitEvaluation = () => {
    setEvalSubmitted(true);
    handleNavigate('hasil');
  };

  const handleRetryEvaluation = () => {
    setEvalAnswers({});
    setEvalSubmitted(false);
    handleNavigate('evaluasi');
  };

  const evalResult = calculateEvaluationResult(evalAnswers, evaluasiQuestions);

  if (currentPage === 'splash') {
    return <SplashScreen onStart={() => handleNavigate('dashboard')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'dashboard' && (
          <DashboardPage
            onNavigate={handleNavigate}
            visitedMateriCount={visitedMateri.length}
            completedStemCount={completedStem.length}
            completedSimCount={completedSimulations.length}
            bestGameScore={bestGameScore}
            lastEvalScore={evalSubmitted ? evalResult.score : null}
          />
        )}

        {currentPage === 'petunjuk' && (
          <PetunjukPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'capaian' && (
          <CapaianPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'materi' && (
          <MateriPage
            activeSubbabIndex={activeSubbabIndex}
            onChangeSubbab={handleChangeSubbab}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'stem' && (
          <StemPage
            completedActivities={completedStem}
            onCompleteActivity={handleCompleteStem}
          />
        )}

        {currentPage === 'simulasi' && (
          <SimulasiPage
            completedSimulations={completedSimulations}
            onCompleteSimulation={handleCompleteSimulation}
          />
        )}

        {currentPage === 'game' && (
          <GamePage
            bestScore={bestGameScore}
            onFinishGame={handleFinishGame}
          />
        )}

        {currentPage === 'evaluasi' && (
          <EvaluasiPage
            studentName={studentName}
            onChangeStudentName={setStudentName}
            answers={evalAnswers}
            onSelectAnswer={handleSelectEvalAnswer}
            onSubmit={handleSubmitEvaluation}
          />
        )}

        {currentPage === 'hasil' && (
          <HasilPage
            studentName={studentName}
            answers={evalAnswers}
            result={evalResult}
            onRetry={handleRetryEvaluation}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'profil' && (
          <ProfilPage onNavigate={handleNavigate} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Media Pembelajaran IPS Kelas IX SMP · Mitigasi Bencana untuk Menunjang SDGs
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('petunjuk')}
              className="hover:text-slate-900 transition-colors"
            >
              Petunjuk
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('capaian')}
              className="hover:text-slate-900 transition-colors"
            >
              Capaian Belajar
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('profil')}
              className="hover:text-slate-900 transition-colors"
            >
              Profil Pengembang
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
