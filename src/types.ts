export type PageId =
  | 'splash'
  | 'dashboard'
  | 'petunjuk'
  | 'capaian'
  | 'materi'
  | 'stem'
  | 'simulasi'
  | 'game'
  | 'evaluasi'
  | 'hasil'
  | 'profil';

export type QuestionCategory =
  | 'Konsep Bencana & Mitigasi'
  | 'Dampak Bencana'
  | 'Science & Technology'
  | 'Engineering & Mathematics'
  | 'Mitigasi & SDGs';

export interface EvaluasiQuestion {
  id: number;
  category: QuestionCategory;
  materiRef: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface CategoryBreakdown {
  category: QuestionCategory;
  materiRef: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface EvaluationResult {
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  percentage: number;
  categoryLabel: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Perlu Bimbingan';
  motivationMessage: string;
  breakdown: CategoryBreakdown[];
  recommendations: string[];
}

export interface QuakeDesignConfig {
  foundation: 'dangkal' | 'beton_bertulang';
  bracing: 'tanpa_pengaku' | 'rangka_silang';
  roof: 'genteng_berat' | 'atap_ringan';
  symmetry: 'asimetris' | 'simetris';
}

export interface DrainageDesignConfig {
  channelWidthCm: number; // 40 to 160
  slopePercent: number; // 1 to 5
  bioporeCount: number; // 0 to 12
  permeablePaving: boolean;
}

export interface EngineeringEvaluation {
  score: number;
  passed: boolean;
  statusLabel: 'Tangguh' | 'Cukup Aman' | 'Berisiko Tinggi';
  summary: string;
  improvements: string[];
}

export interface RiskCalculationResult {
  riskScore: number;
  riskLevel: 'Rendah' | 'Sedang' | 'Tinggi';
  guidance: string;
}

export interface EvacuationMetricsResult {
  travelTimeMinutes: number;
  travelTimeFormatted: string;
  damagePercentage: number;
  waterLitersPerDay: number;
  foodPacksPerDay: number;
  isWithinGoldenTime: boolean;
}

export interface GameSummaryResult {
  totalScore: number;
  maxPossibleScore: number;
  correctCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  rankTitle: string;
  motivation: string;
}
