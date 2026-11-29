import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDisasterRisk,
  calculateEvaluationResult,
  calculateEvacuationMetrics,
  calculateGameScore,
  evaluateDrainageDesign,
  evaluateQuakeDesign,
} from './learningLogic';
import type { EvaluasiQuestion } from '../types';

const sampleQuestions: EvaluasiQuestion[] = [
  {
    id: 1,
    category: 'Konsep Bencana & Mitigasi',
    materiRef: 'Subbab A & C',
    question: 'Contoh soal 1',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 0,
    explanation: 'Penjelasan 1',
  },
  {
    id: 2,
    category: 'Dampak Bencana',
    materiRef: 'Subbab B',
    question: 'Contoh soal 2',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    explanation: 'Penjelasan 2',
  },
  {
    id: 3,
    category: 'Mitigasi & SDGs',
    materiRef: 'Subbab E',
    question: 'Contoh soal 3',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 2,
    explanation: 'Penjelasan 3',
  },
];

test('calculateEvaluationResult computes accurate scores and weak topic recommendations', () => {
  const result = calculateEvaluationResult(
    { 1: 0, 2: 0, 3: 2 },
    sampleQuestions
  );

  assert.equal(result.correctCount, 2);
  assert.equal(result.wrongCount, 1);
  assert.equal(result.percentage, 67);
  assert.equal(result.score, 67);
  assert.equal(result.categoryLabel, 'Cukup');
  assert.equal(result.recommendations.length, 1);
  assert.match(result.recommendations[0], /Subbab B/);
});

test('calculateEvaluationResult awards Sangat Baik when all answers are correct', () => {
  const result = calculateEvaluationResult(
    { 1: 0, 2: 1, 3: 2 },
    sampleQuestions
  );

  assert.equal(result.score, 100);
  assert.equal(result.categoryLabel, 'Sangat Baik');
  assert.equal(result.breakdown.length, 3);
});

test('calculateDisasterRisk accurately classifies low, medium, and high risk', () => {
  const high = calculateDisasterRisk(9, 8, 2);
  assert.equal(high.riskScore, 36);
  assert.equal(high.riskLevel, 'Tinggi');

  const medium = calculateDisasterRisk(6, 5, 4);
  assert.equal(medium.riskScore, 7.5);
  assert.equal(medium.riskLevel, 'Sedang');

  const low = calculateDisasterRisk(3, 3, 9);
  assert.equal(low.riskScore, 1);
  assert.equal(low.riskLevel, 'Rendah');
});

test('calculateEvacuationMetrics computes travel time, damage %, and relief aid needs', () => {
  const metrics = calculateEvacuationMetrics(900, 1.5, 200, 30, 120);
  assert.equal(metrics.travelTimeMinutes, 10);
  assert.equal(metrics.travelTimeFormatted, '10 menit 0 detik');
  assert.equal(metrics.damagePercentage, 25);
  assert.equal(metrics.waterLitersPerDay, 3000);
  assert.equal(metrics.foodPacksPerDay, 400);
  assert.equal(metrics.isWithinGoldenTime, true);
});

test('evaluateQuakeDesign scores optimal seismic design at 100 and passes', () => {
  const optimal = evaluateQuakeDesign({
    foundation: 'beton_bertulang',
    bracing: 'rangka_silang',
    roof: 'atap_ringan',
    symmetry: 'simetris',
  });
  assert.equal(optimal.score, 100);
  assert.equal(optimal.passed, true);
  assert.equal(optimal.statusLabel, 'Tangguh');

  const weak = evaluateQuakeDesign({
    foundation: 'dangkal',
    bracing: 'tanpa_pengaku',
    roof: 'genteng_berat',
    symmetry: 'asimetris',
  });
  assert.equal(weak.score, 20);
  assert.equal(weak.passed, false);
  assert.equal(weak.statusLabel, 'Berisiko Tinggi');
  assert.equal(weak.improvements.length, 4);
});

test('evaluateDrainageDesign evaluates width, slope, biopores, and permeable paving', () => {
  const optimal = evaluateDrainageDesign({
    channelWidthCm: 120,
    slopePercent: 3,
    bioporeCount: 8,
    permeablePaving: true,
  });
  assert.equal(optimal.score, 100);
  assert.equal(optimal.passed, true);

  const poor = evaluateDrainageDesign({
    channelWidthCm: 50,
    slopePercent: 1,
    bioporeCount: 1,
    permeablePaving: false,
  });
  assert.equal(poor.passed, false);
  assert.equal(poor.statusLabel, 'Berisiko Tinggi');
});

test('calculateGameScore computes rank and accuracy accurately', () => {
  const summary = calculateGameScore(5, 5, 20, 15);
  assert.equal(summary.totalScore, 115);
  assert.equal(summary.accuracyPercent, 100);
  assert.equal(summary.rankTitle, 'Pahlawan Mitigasi SDGs');
});
