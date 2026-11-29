import type {
  CategoryBreakdown,
  DrainageDesignConfig,
  EngineeringEvaluation,
  EvaluasiQuestion,
  EvaluationResult,
  EvacuationMetricsResult,
  GameSummaryResult,
  QuakeDesignConfig,
  QuestionCategory,
  RiskCalculationResult,
} from '../types';

export function calculateEvaluationResult(
  answers: Record<number, number>,
  questions: EvaluasiQuestion[]
): EvaluationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;

  const categoryTotals = new Map<
    QuestionCategory,
    { correct: number; total: number; materiRef: string }
  >();

  for (const q of questions) {
    const existing = categoryTotals.get(q.category) ?? {
      correct: 0,
      total: 0,
      materiRef: q.materiRef,
    };
    existing.total += 1;

    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      existing.correct += 1;
    }

    categoryTotals.set(q.category, existing);
  }

  const wrongCount = totalQuestions - correctCount;
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const score = percentage;

  let categoryLabel: EvaluationResult['categoryLabel'] = 'Perlu Bimbingan';
  let motivationMessage =
    'Jangan berkecil hati! Terus pelajari kembali materi mitigasi bencana dan coba simulasi STEM agar pemahamanmu makin kuat.';

  if (percentage >= 85) {
    categoryLabel = 'Sangat Baik';
    motivationMessage =
      'Luar biasa! Kamu sudah menguasai konsep mitigasi bencana berbasis STEM dan perannya dalam mewujudkan SDGs. Terus sebarkan kesadaran siaga bencana di lingkungan sekolahmu!';
  } else if (percentage >= 70) {
    categoryLabel = 'Baik';
    motivationMessage =
      'Bagus sekali! Pemahamanmu tentang mitigasi bencana dan SDGs sudah baik. Tingkatkan ketelitian pada topik yang masih kurang agar hasilnya semakin maksimal.';
  } else if (percentage >= 55) {
    categoryLabel = 'Cukup';
    motivationMessage =
      'Usaha yang cukup baik! Luangkan waktu untuk mengulang kembali subbab materi dan mencoba ulang simulasi kebencanaan sebelum mengerjakan evaluasi lagi.';
  }

  const breakdown: CategoryBreakdown[] = Array.from(categoryTotals.entries()).map(
    ([category, stat]) => ({
      category,
      materiRef: stat.materiRef,
      correct: stat.correct,
      total: stat.total,
      percentage:
        stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    })
  );

  const recommendations = breakdown
    .filter((item) => item.percentage < 70)
    .map(
      (item) =>
        `Pelajari kembali ${item.materiRef} (${item.correct}/${item.total} benar)`
    );

  if (recommendations.length === 0) {
    recommendations.push(
      'Semua kompetensi telah tercapai dengan baik. Lanjutkan eksplorasi proyek rekayasa dan misi penyelamatan level Sulit!'
    );
  }

  return {
    score,
    correctCount,
    wrongCount,
    totalQuestions,
    percentage,
    categoryLabel,
    motivationMessage,
    breakdown,
    recommendations,
  };
}

export function calculateDisasterRisk(
  hazardIndex: number,
  vulnerabilityIndex: number,
  capacityIndex: number
): RiskCalculationResult {
  const safeHazard = Math.max(1, Math.min(10, hazardIndex));
  const safeVulnerability = Math.max(1, Math.min(10, vulnerabilityIndex));
  const safeCapacity = Math.max(1, Math.min(10, capacityIndex));

  const rawRisk = (safeHazard * safeVulnerability) / safeCapacity;
  const riskScore = Math.round(rawRisk * 10) / 10;

  if (riskScore >= 12) {
    return {
      riskScore,
      riskLevel: 'Tinggi',
      guidance:
        'Risiko tinggi! Diperlukan peningkatan kapasitas mitigasi segera (jalur evakuasi, peringatan dini, dan bangunan aman) serta penurunan kerentanan wilayah.',
    };
  }
  if (riskScore >= 5) {
    return {
      riskScore,
      riskLevel: 'Sedang',
      guidance:
        'Risiko sedang. Perkuat kesiapsiagaan warga melalui simulasi rutin, pemetaan wilayah rawan, dan pemeliharaan infrastruktur pelindung.',
    };
  }
  return {
    riskScore,
    riskLevel: 'Rendah',
    guidance:
      'Risiko rendah. Pertahankan kapasitas mitigasi masyarakat dan kelestarian lingkungan untuk menjaga ketangguhan wilayah.',
  };
}

export function calculateEvacuationMetrics(
  distanceMeters: number,
  speedMetersPerSecond: number,
  population: number,
  damagedBuildings: number,
  totalBuildings: number
): EvacuationMetricsResult {
  const safeDistance = Math.max(0, distanceMeters);
  const safeSpeed = Math.max(0.5, speedMetersPerSecond);
  const seconds = safeDistance / safeSpeed;
  const travelTimeMinutes = Math.round((seconds / 60) * 10) / 10;

  const wholeMinutes = Math.floor(seconds / 60);
  const remSeconds = Math.round(seconds % 60);
  const travelTimeFormatted =
    wholeMinutes > 0
      ? `${wholeMinutes} menit ${remSeconds} detik`
      : `${remSeconds} detik`;

  const damagePercentage =
    totalBuildings > 0
      ? Math.round((Math.min(damagedBuildings, totalBuildings) / totalBuildings) * 1000) /
        10
      : 0;

  // Standar BNPB/Sphere minimum: ~15 liter air bersih dan 2 paket makanan siap saji per jiwa per hari pada kondisi darurat
  const safePopulation = Math.max(0, Math.round(population));
  const waterLitersPerDay = safePopulation * 15;
  const foodPacksPerDay = safePopulation * 2;

  return {
    travelTimeMinutes,
    travelTimeFormatted,
    damagePercentage,
    waterLitersPerDay,
    foodPacksPerDay,
    isWithinGoldenTime: travelTimeMinutes <= 15,
  };
}

export function evaluateQuakeDesign(
  config: QuakeDesignConfig
): EngineeringEvaluation {
  let score = 20;
  const improvements: string[] = [];

  if (config.foundation === 'beton_bertulang') {
    score += 25;
  } else {
    improvements.push(
      'Ganti pondasi dangkal menjadi pondasi beton bertulang agar struktur terikat kuat ke tanah.'
    );
  }

  if (config.bracing === 'rangka_silang') {
    score += 25;
  } else {
    improvements.push(
      'Tambahkan pengaku diagonal (rangka silang / cross-bracing) untuk menahan gaya geser horizontal gempa.'
    );
  }

  if (config.roof === 'atap_ringan') {
    score += 15;
  } else {
    improvements.push(
      'Gunakan material atap ringan (seperti baja ringan/galvalum) agar beban inersia di bagian atas bangunan berkurang.'
    );
  }

  if (config.symmetry === 'simetris') {
    score += 15;
  } else {
    improvements.push(
      'Rancang denah bangunan yang simetris supaya gaya puntir (torsi) saat gempa tidak merusak sudut bangunan.'
    );
  }

  const passed = score >= 75;
  const statusLabel: EngineeringEvaluation['statusLabel'] =
    score >= 85 ? 'Tangguh' : score >= 60 ? 'Cukup Aman' : 'Berisiko Tinggi';

  const summary =
    score >= 85
      ? 'Desain bangunan sangat kokoh! Pondasi bertulang, pengaku silang, atap ringan, dan denah simetris mampu meredam guncangan gempa dengan aman.'
      : score >= 60
        ? 'Bangunan masih berdiri pada gempa sedang, tetapi berisiko retak parah saat gempa kuat. Lakukan perbaikan pada elemen yang kurang.'
        : 'Struktur mengalami kegagalan saat uji guncangan! Beban berlebih dan kurangnya pengaku membuat bangunan rentan roboh.';

  return {
    score,
    passed,
    statusLabel,
    summary,
    improvements,
  };
}

export function evaluateDrainageDesign(
  config: DrainageDesignConfig
): EngineeringEvaluation {
  let score = 15;
  const improvements: string[] = [];

  if (config.channelWidthCm >= 100) {
    score += 25;
  } else if (config.channelWidthCm >= 70) {
    score += 15;
    improvements.push(
      'Perlebar saluran drainase minimal 100 cm agar kapasitas debit air hujan deras tertampung.'
    );
  } else {
    improvements.push(
      'Saluran terlalu sempit (< 70 cm); perlu diperlebar agar air hujan tidak cepat meluap.'
    );
  }

  if (config.slopePercent >= 2 && config.slopePercent <= 4) {
    score += 20;
  } else if (config.slopePercent < 2) {
    score += 5;
    improvements.push(
      'Tingkatkan kemiringan saluran menjadi 2%–4% agar air mengalir lancar dan tidak mengendapkan lumpur.'
    );
  } else {
    score += 12;
    improvements.push(
      'Kemiringan > 4% dapat memicu aliran terlalu deras (erosi dasar saluran); idealnya 2%–4%.'
    );
  }

  if (config.bioporeCount >= 6) {
    score += 20;
  } else if (config.bioporeCount >= 3) {
    score += 10;
    improvements.push(
      'Tambahkan lubang resapan biopori (minimal 6 titik) untuk mempercepat penyerapan air ke dalam tanah.'
    );
  } else {
    improvements.push(
      'Jumlah lubang resapan biopori masih terlalu sedikit; tambah minimal 6 titik resapan.'
    );
  }

  if (config.permeablePaving) {
    score += 20;
  } else {
    improvements.push(
      'Ganti perkerasan kedap air dengan paving berpori (permeable paving) untuk mengurangi limpasan permukaan.'
    );
  }

  const passed = score >= 75;
  const statusLabel: EngineeringEvaluation['statusLabel'] =
    score >= 85 ? 'Tangguh' : score >= 60 ? 'Cukup Aman' : 'Berisiko Tinggi';

  const summary =
    score >= 85
      ? 'Sistem drainase berwawasan lingkungan bekerja optimal! Kapasitas saluran memadai dan air hujan cepat meresap ke tanah tanpa genangan.'
      : score >= 60
        ? 'Drainase mampu menahan hujan ringan-sedang, tetapi masih berpotensi meluap saat curah hujan ekstrem.'
        : 'Air hujan meluap ke permukiman! Limpasan permukaan terlalu tinggi karena kapasitas saluran dan daya resap tanah rendah.';

  return {
    score,
    passed,
    statusLabel,
    summary,
    improvements,
  };
}

export function calculateGameScore(
  correctCount: number,
  totalQuestions: number,
  pointsPerCorrect: number,
  streakBonuses: number
): GameSummaryResult {
  const safeCorrect = Math.max(0, Math.min(correctCount, totalQuestions));
  const totalScore = safeCorrect * pointsPerCorrect + streakBonuses;
  const maxPossibleScore = totalQuestions * pointsPerCorrect;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((safeCorrect / totalQuestions) * 100) : 0;

  let rankTitle = 'Relawan Pemula';
  let motivation =
    'Langkah awal yang hebat! Terus berlatih mengenali risiko bencana dan solusi STEM agar menjadi agen mitigasi andal.';

  if (accuracyPercent >= 80) {
    rankTitle = 'Pahlawan Mitigasi SDGs';
    motivation =
      'Selamat, Agen! Kamu berhasil menyelesaikan misi penyelamatan dengan keputusan cepat, tepat, dan berlandaskan prinsip STEM serta SDGs.';
  } else if (accuracyPercent >= 60) {
    rankTitle = 'Agen Siaga Tangguh';
    motivation =
      'Kerja bagus, Agen! Ketangkasanmu sudah teruji, tingkatkan lagi pemahamanmu pada level berikutnya untuk meraih gelar Pahlawan Mitigasi.';
  }

  return {
    totalScore,
    maxPossibleScore,
    correctCount: safeCorrect,
    totalQuestions,
    accuracyPercent,
    rankTitle,
    motivation,
  };
}
